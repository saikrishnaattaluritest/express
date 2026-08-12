'use strict'

var express = require('..');
var request = require('supertest');

describe('res.cache(maxAgeSeconds)', function(){
  it('should set the Cache-Control header', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache(3600);
      res.end();
    });

    request(app)
    .get('/')
    .expect('Cache-Control', 'public, max-age=3600')
    .expect(200, done);
  })

  it('should support a max-age of 0', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache(0);
      res.end();
    });

    request(app)
    .get('/')
    .expect('Cache-Control', 'public, max-age=0')
    .expect(200, done);
  })

  it('should return the response for chaining', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache(60).status(201).end();
    });

    request(app)
    .get('/')
    .expect('Cache-Control', 'public, max-age=60')
    .expect(201, done);
  })

  it('should overwrite a previously set Cache-Control header', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.set('Cache-Control', 'no-store');
      res.cache(120);
      res.end();
    });

    request(app)
    .get('/')
    .expect('Cache-Control', 'public, max-age=120')
    .expect(200, done);
  })

  describe('invalid max age values', function () {
    it('should raise error for missing max age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache();
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max age/, done);
    })

    it('should raise error for undefined max age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(undefined);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max age/, done);
    })

    it('should raise error for null max age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(null);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max age/, done);
    })

    it('should raise error for empty string max age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache('');
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max age/, done);
    })

    it('should raise error for string max age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache('3600');
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max age/, done);
    })

    it('should raise error for NaN max age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(NaN);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max age/, done);
    })

    it('should raise error for non-integer (float) max age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(60.5);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max age/, done);
    })

    it('should raise error for negative max age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(-1);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max age/, done);
    })

    it('should raise error for array max age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache([3600]);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max age/, done);
    })

    it('should raise error for object max age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache({ maxAge: 3600 });
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max age/, done);
    })

    it('should raise error for boolean max age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(true);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max age/, done);
    })
  })
})

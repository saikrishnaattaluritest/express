'use strict'

var express = require('..');
var request = require('supertest');

describe('res.cache(maxAgeSeconds)', function(){
  it('should set Cache-Control to public with the given max-age', function (done) {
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

  it('should accept a max-age of 0', function (done) {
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

  it('should be chainable', function (done) {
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

  describe('invalid max-age', function () {
    it('should raise error for undefined max-age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(undefined).end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max-age/, done);
    })

    it('should raise error for null max-age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(null).end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max-age/, done);
    })

    it('should raise error for missing max-age argument', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache().end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max-age/, done);
    })

    it('should raise error for string max-age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache('3600').end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max-age/, done);
    })

    it('should raise error for empty string max-age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache('').end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max-age/, done);
    })

    it('should raise error for non-integer max-age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(60.5).end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max-age/, done);
    })

    it('should raise error for NaN max-age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(NaN).end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max-age/, done);
    })

    it('should raise error for Infinity max-age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(Infinity).end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max-age/, done);
    })

    it('should raise error for negative max-age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(-1).end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max-age/, done);
    })

    it('should raise error for array max-age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache([3600]).end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max-age/, done);
    })

    it('should raise error for object max-age', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache({}).end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid max-age/, done);
    })
  })
})

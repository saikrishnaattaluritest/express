'use strict'

var express = require('..');
var request = require('supertest');

describe('res.cache(maxAgeSeconds)', function(){
  it('should set the Cache-Control header', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache(60);
      res.end();
    });

    request(app)
    .get('/')
    .expect('Cache-Control', 'public, max-age=60')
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

  it('should overwrite a previously set Cache-Control header', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.set('Cache-Control', 'no-cache');
      res.cache(120);
      res.end();
    });

    request(app)
    .get('/')
    .expect('Cache-Control', 'public, max-age=120')
    .expect(200, done);
  })

  it('should be chainable', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache(30).status(201).end();
    });

    request(app)
    .get('/')
    .expect('Cache-Control', 'public, max-age=30')
    .expect(201, done);
  })

  describe('invalid maxAgeSeconds', function () {
    it('should raise error for missing maxAgeSeconds', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache().end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done);
    })

    it('should raise error for undefined maxAgeSeconds', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(undefined).end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done);
    })

    it('should raise error for null maxAgeSeconds', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(null).end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done);
    })

    it('should raise error for NaN maxAgeSeconds', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(NaN).end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done);
    })

    it('should raise error for empty string maxAgeSeconds', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache('').end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done);
    })

    it('should raise error for non-numeric string maxAgeSeconds', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache('abc').end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done);
    })

    it('should raise error for numeric string maxAgeSeconds', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache('60').end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done);
    })

    it('should raise error for non-integer maxAgeSeconds', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(60.5).end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done);
    })

    it('should raise error for negative maxAgeSeconds', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(-1).end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done);
    })

    it('should raise error for array maxAgeSeconds', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache([60]).end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done);
    })

    it('should raise error for object maxAgeSeconds', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache({ maxAge: 60 }).end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done);
    })

    it('should raise error for boolean maxAgeSeconds', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(true).end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done);
    })
  })
})

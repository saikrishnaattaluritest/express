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

  it('should set max-age to 0', function (done) {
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
      res.set('Cache-Control', 'no-store');
      res.cache(60);
      res.end();
    });

    request(app)
    .get('/')
    .expect('Cache-Control', 'public, max-age=60')
    .expect(200, done);
  })

  it('should be chainable', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache(120).status(201).end();
    });

    request(app)
    .get('/')
    .expect('Cache-Control', 'public, max-age=120')
    .expect(201, done);
  })

  describe('with missing or malformed input', function () {
    it('should throw when called with no arguments', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache();
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /maxAgeSeconds must be an integer/, done)
    })

    it('should throw when called with undefined', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(undefined);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /maxAgeSeconds must be an integer/, done)
    })

    it('should throw when called with null', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(null);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /maxAgeSeconds must be an integer/, done)
    })

    it('should throw when called with an empty string', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache('');
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /maxAgeSeconds must be an integer/, done)
    })

    it('should throw when called with a non-numeric string', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache('abc');
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /maxAgeSeconds must be an integer/, done)
    })

    it('should throw when called with a float', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(3.5);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /maxAgeSeconds must be an integer/, done)
    })

    it('should throw when called with NaN', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(NaN);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /maxAgeSeconds must be an integer/, done)
    })

    it('should throw when called with an array', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache([3600]);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /maxAgeSeconds must be an integer/, done)
    })

    it('should throw when called with an object', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache({});
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /maxAgeSeconds must be an integer/, done)
    })

    it('should throw a RangeError when called with a negative number', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(-1);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /maxAgeSeconds must be greater than or equal to 0/, done)
    })
  })
})

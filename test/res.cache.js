'use strict'
const express = require('../.');
const request = require('supertest');

describe('res', function () {
  describe('.cache(maxAgeSeconds)', function () {

    it('should set the Cache-Control header', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(60).end();
      });

      request(app)
        .get('/')
        .expect('Cache-Control', 'public, max-age=60')
        .expect(200, done);
    });

    it('should allow a max-age of 0', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(0).end();
      });

      request(app)
        .get('/')
        .expect('Cache-Control', 'public, max-age=0')
        .expect(200, done);
    });

    it('should be chainable', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(120).status(200).end('ok');
      });

      request(app)
        .get('/')
        .expect('Cache-Control', 'public, max-age=120')
        .expect(200, 'ok', done);
    });

    it('should allow the largest safe integer', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(Number.MAX_SAFE_INTEGER).end();
      });

      request(app)
        .get('/')
        .expect('Cache-Control', 'public, max-age=' + Number.MAX_SAFE_INTEGER)
        .expect(200, done);
    });

    describe('invalid maxAgeSeconds', function () {
      it('should raise error for negative maxAgeSeconds', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache(-1).end();
        });

        request(app)
          .get('/')
          .expect(500, /Invalid maxAgeSeconds/, done);
      });

      it('should raise error for non-integer maxAgeSeconds', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache(60.5).end();
        });

        request(app)
          .get('/')
          .expect(500, /Invalid maxAgeSeconds/, done);
      });

      it('should raise error for undefined maxAgeSeconds', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache(undefined).end();
        });

        request(app)
          .get('/')
          .expect(500, /Invalid maxAgeSeconds/, done);
      });

      it('should raise error for null maxAgeSeconds', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache(null).end();
        });

        request(app)
          .get('/')
          .expect(500, /Invalid maxAgeSeconds/, done);
      });

      it('should raise error for string maxAgeSeconds', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache('60').end();
        });

        request(app)
          .get('/')
          .expect(500, /Invalid maxAgeSeconds/, done);
      });

      it('should raise error for NaN maxAgeSeconds', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache(NaN).end();
        });

        request(app)
          .get('/')
          .expect(500, /Invalid maxAgeSeconds/, done);
      });

      it('should raise error for Infinity maxAgeSeconds', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache(Infinity).end();
        });

        request(app)
          .get('/')
          .expect(500, /Invalid maxAgeSeconds/, done);
      });

      it('should raise error for maxAgeSeconds too large to be a safe integer', function (done) {
        var app = express();

        app.use(function (req, res) {
          // 1e21 is an integer per Number.isInteger, but stringifies to
          // exponential notation ("1e+21"), which would corrupt the header.
          res.cache(1e21).end();
        });

        request(app)
          .get('/')
          .expect(500, /Invalid maxAgeSeconds/, done);
      });

      it('should raise error for boolean maxAgeSeconds', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache(true).end();
        });

        request(app)
          .get('/')
          .expect(500, /Invalid maxAgeSeconds/, done);
      });

      it('should raise error for array maxAgeSeconds', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache([60]).end();
        });

        request(app)
          .get('/')
          .expect(500, /Invalid maxAgeSeconds/, done);
      });

      it('should raise error for object maxAgeSeconds', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache({}).end();
        });

        request(app)
          .get('/')
          .expect(500, /Invalid maxAgeSeconds/, done);
      });

      it('should raise error for empty string maxAgeSeconds', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache('').end();
        });

        request(app)
          .get('/')
          .expect(500, /Invalid maxAgeSeconds/, done);
      });
    });
  });
});

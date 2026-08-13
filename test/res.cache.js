'use strict'

var express = require('..');
var request = require('supertest');

describe('res', function(){
  describe('.cache(maxAge)', function(){
    describe('with a valid maxAge', function(){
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

      it('should support zero', function (done) {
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
    })

    describe('with an invalid maxAge', function(){
      it('should throw for a negative number', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache(-1);
          res.end();
        });

        request(app)
        .get('/')
        .expect(500, /Invalid max-age/, done);
      })

      it('should throw for a non-integer number', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache(1.5);
          res.end();
        });

        request(app)
        .get('/')
        .expect(500, /Invalid max-age/, done);
      })

      it('should throw for a string', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache('3600');
          res.end();
        });

        request(app)
        .get('/')
        .expect(500, /Invalid max-age/, done);
      })

      it('should throw for an empty string', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache('');
          res.end();
        });

        request(app)
        .get('/')
        .expect(500, /Invalid max-age/, done);
      })

      it('should throw for NaN', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache(NaN);
          res.end();
        });

        request(app)
        .get('/')
        .expect(500, /Invalid max-age/, done);
      })

      it('should throw for Infinity', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache(Infinity);
          res.end();
        });

        request(app)
        .get('/')
        .expect(500, /Invalid max-age/, done);
      })

      it('should throw for undefined', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache(undefined);
          res.end();
        });

        request(app)
        .get('/')
        .expect(500, /Invalid max-age/, done);
      })

      it('should throw when called with no arguments', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache();
          res.end();
        });

        request(app)
        .get('/')
        .expect(500, /Invalid max-age/, done);
      })

      it('should throw for null', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache(null);
          res.end();
        });

        request(app)
        .get('/')
        .expect(500, /Invalid max-age/, done);
      })

      it('should throw for a boolean', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache(true);
          res.end();
        });

        request(app)
        .get('/')
        .expect(500, /Invalid max-age/, done);
      })

      it('should throw for an array', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache([3600]);
          res.end();
        });

        request(app)
        .get('/')
        .expect(500, /Invalid max-age/, done);
      })

      it('should throw for an object', function (done) {
        var app = express();

        app.use(function (req, res) {
          res.cache({ maxAge: 3600 });
          res.end();
        });

        request(app)
        .get('/')
        .expect(500, /Invalid max-age/, done);
      })
    })
  })
})

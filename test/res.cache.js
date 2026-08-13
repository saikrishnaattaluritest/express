'use strict'

var express = require('..');
var request = require('supertest');

describe('res', function(){
  describe('.cache(maxAgeSeconds)', function(){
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

    it('should return the response for chaining', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(60).end('ok');
      });

      request(app)
      .get('/')
      .expect('Cache-Control', 'public, max-age=60')
      .expect(200, 'ok', done);
    })

    it('should work with a max-age of 0', function (done) {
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

    it('should throw a TypeError when maxAgeSeconds is missing', function (done) {
      var app = express();

      app.use(function (req, res) {
        try {
          res.cache();
          res.end();
        } catch (e) {
          res.status(500).end(e.name);
        }
      });

      request(app)
      .get('/')
      .expect(500, 'TypeError', done);
    })

    it('should throw a TypeError when maxAgeSeconds is undefined', function (done) {
      var app = express();

      app.use(function (req, res) {
        try {
          res.cache(undefined);
          res.end();
        } catch (e) {
          res.status(500).end(e.name);
        }
      });

      request(app)
      .get('/')
      .expect(500, 'TypeError', done);
    })

    it('should throw a TypeError when maxAgeSeconds is an empty string', function (done) {
      var app = express();

      app.use(function (req, res) {
        try {
          res.cache('');
          res.end();
        } catch (e) {
          res.status(500).end(e.name);
        }
      });

      request(app)
      .get('/')
      .expect(500, 'TypeError', done);
    })

    it('should throw a TypeError when maxAgeSeconds is null', function (done) {
      var app = express();

      app.use(function (req, res) {
        try {
          res.cache(null);
          res.end();
        } catch (e) {
          res.status(500).end(e.name);
        }
      });

      request(app)
      .get('/')
      .expect(500, 'TypeError', done);
    })

    it('should throw a TypeError when maxAgeSeconds is NaN', function (done) {
      var app = express();

      app.use(function (req, res) {
        try {
          res.cache(NaN);
          res.end();
        } catch (e) {
          res.status(500).end(e.name);
        }
      });

      request(app)
      .get('/')
      .expect(500, 'TypeError', done);
    })

    it('should throw a TypeError when maxAgeSeconds is a non-numeric string', function (done) {
      var app = express();

      app.use(function (req, res) {
        try {
          res.cache('abc');
          res.end();
        } catch (e) {
          res.status(500).end(e.name);
        }
      });

      request(app)
      .get('/')
      .expect(500, 'TypeError', done);
    })

    it('should throw a TypeError when maxAgeSeconds is a non-integer number', function (done) {
      var app = express();

      app.use(function (req, res) {
        try {
          res.cache(12.5);
          res.end();
        } catch (e) {
          res.status(500).end(e.name);
        }
      });

      request(app)
      .get('/')
      .expect(500, 'TypeError', done);
    })

    it('should throw a TypeError when maxAgeSeconds is an object', function (done) {
      var app = express();

      app.use(function (req, res) {
        try {
          res.cache({});
          res.end();
        } catch (e) {
          res.status(500).end(e.name);
        }
      });

      request(app)
      .get('/')
      .expect(500, 'TypeError', done);
    })

    it('should throw a RangeError when maxAgeSeconds is negative', function (done) {
      var app = express();

      app.use(function (req, res) {
        try {
          res.cache(-1);
          res.end();
        } catch (e) {
          res.status(500).end(e.name);
        }
      });

      request(app)
      .get('/')
      .expect(500, 'RangeError', done);
    })
  })
})

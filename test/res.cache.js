'use strict'

var express = require('..');
var request = require('supertest');

describe('res.cache(maxAgeSeconds)', function(){
  it('should set Cache-Control to public with given max-age', function (done) {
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

  it('should support max-age of 0', function (done) {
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

  it('should support large max-age values', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache(60 * 60 * 24 * 365);
      res.end();
    });

    request(app)
    .get('/')
    .expect('Cache-Control', 'public, max-age=31536000')
    .expect(200, done);
  })

  it('should return itself for chaining', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache(120).status(201).end();
    });

    request(app)
    .get('/')
    .expect('Cache-Control', 'public, max-age=120')
    .expect(201, done);
  })

  describe('invalid maxAgeSeconds', function () {
    it('should throw when maxAgeSeconds is missing', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache();
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done)
    })

    it('should throw when maxAgeSeconds is undefined', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(undefined);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done)
    })

    it('should throw when maxAgeSeconds is null', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(null);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done)
    })

    it('should throw when maxAgeSeconds is an empty string', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache('');
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done)
    })

    it('should throw when maxAgeSeconds is a non-numeric string', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache('abc');
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done)
    })

    it('should throw when maxAgeSeconds is a numeric string', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache('60');
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done)
    })

    it('should throw when maxAgeSeconds is NaN', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(NaN);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done)
    })

    it('should throw when maxAgeSeconds is Infinity', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(Infinity);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done)
    })

    it('should throw when maxAgeSeconds is a float', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(1.5);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done)
    })

    it('should throw when maxAgeSeconds is a boolean', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(true);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done)
    })

    it('should throw when maxAgeSeconds is an object', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache({});
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done)
    })

    it('should throw when maxAgeSeconds is an array', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache([60]);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done)
    })

    it('should throw TypeError (not RangeError) for non-integer input', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache('abc');
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid maxAgeSeconds/, done)
    })

    it('should throw when maxAgeSeconds is negative', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(-1);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /Invalid maxAgeSeconds/, done)
    })

    it('should throw RangeError (not TypeError) for negative input', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(-1);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /RangeError: Invalid maxAgeSeconds/, done)
    })
  })
})

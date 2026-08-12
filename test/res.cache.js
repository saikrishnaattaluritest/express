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
    .expect(200, done)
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
    .expect(200, done)
  })

  it('should return itself for chaining', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache(60).status(201).end();
    });

    request(app)
    .get('/')
    .expect('Cache-Control', 'public, max-age=60')
    .expect(201, done)
  })

  it('should throw for a non-integer maxAgeSeconds', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache('foo');
      res.end();
    });

    request(app)
    .get('/')
    .expect(500, /maxAgeSeconds must be a non-negative integer/, done)
  })

  it('should throw for a negative maxAgeSeconds', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache(-1);
      res.end();
    });

    request(app)
    .get('/')
    .expect(500, /maxAgeSeconds must be a non-negative integer/, done)
  })

  it('should throw when maxAgeSeconds is missing', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache();
      res.end();
    });

    request(app)
    .get('/')
    .expect(500, /maxAgeSeconds must be a non-negative integer/, done)
  })

  it('should throw when maxAgeSeconds is undefined', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache(undefined);
      res.end();
    });

    request(app)
    .get('/')
    .expect(500, /maxAgeSeconds must be a non-negative integer/, done)
  })

  it('should throw when maxAgeSeconds is null', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache(null);
      res.end();
    });

    request(app)
    .get('/')
    .expect(500, /maxAgeSeconds must be a non-negative integer/, done)
  })

  it('should throw when maxAgeSeconds is an empty string', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache('');
      res.end();
    });

    request(app)
    .get('/')
    .expect(500, /maxAgeSeconds must be a non-negative integer/, done)
  })

  it('should throw when maxAgeSeconds is NaN', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache(NaN);
      res.end();
    });

    request(app)
    .get('/')
    .expect(500, /maxAgeSeconds must be a non-negative integer/, done)
  })

  it('should throw when maxAgeSeconds is Infinity', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache(Infinity);
      res.end();
    });

    request(app)
    .get('/')
    .expect(500, /maxAgeSeconds must be a non-negative integer/, done)
  })

  it('should throw when maxAgeSeconds is not a safe integer', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache(Number.MAX_SAFE_INTEGER + 2);
      res.end();
    });

    request(app)
    .get('/')
    .expect(500, /maxAgeSeconds must be a non-negative integer/, done)
  })

  it('should throw when maxAgeSeconds is a float', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache(3.5);
      res.end();
    });

    request(app)
    .get('/')
    .expect(500, /maxAgeSeconds must be a non-negative integer/, done)
  })

  it('should throw when maxAgeSeconds is a boolean', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache(true);
      res.end();
    });

    request(app)
    .get('/')
    .expect(500, /maxAgeSeconds must be a non-negative integer/, done)
  })

  it('should throw when maxAgeSeconds is an array', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache([3600]);
      res.end();
    });

    request(app)
    .get('/')
    .expect(500, /maxAgeSeconds must be a non-negative integer/, done)
  })

  it('should throw when maxAgeSeconds is an object', function (done) {
    var app = express();

    app.use(function (req, res) {
      res.cache({ maxAge: 3600 });
      res.end();
    });

    request(app)
    .get('/')
    .expect(500, /maxAgeSeconds must be a non-negative integer/, done)
  })
})

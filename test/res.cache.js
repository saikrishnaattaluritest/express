'use strict'

var express = require('..');
var request = require('supertest');

describe('res.cache(maxAge)', function(){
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

  it('should accept a maxAge of 0', function (done) {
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

  describe('invalid maxAge values', function () {
    it('should raise error when maxAge is missing', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache();
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /max-age must be a number/, done);
    })

    it('should raise error when maxAge is null', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(null);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /max-age must be a number/, done);
    })

    it('should raise error when maxAge is an empty string', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache('');
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /max-age must be a number/, done);
    })

    it('should raise error when maxAge is a non-numeric string', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache('abc');
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /max-age must be a number/, done);
    })

    it('should raise error when maxAge is NaN', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(NaN);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /max-age must be a number/, done);
    })

    it('should raise error when maxAge is an object', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache({});
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /max-age must be a number/, done);
    })

    it('should raise error when maxAge is an array', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache([]);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /max-age must be a number/, done);
    })

    it('should raise error when maxAge is negative', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(-1);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /max-age must be a non-negative finite number/, done);
    })

    it('should raise error when maxAge is Infinity', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(Infinity);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /max-age must be a non-negative finite number/, done);
    })

    it('should raise error when maxAge is -Infinity', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.cache(-Infinity);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /max-age must be a non-negative finite number/, done);
    })
  })
})

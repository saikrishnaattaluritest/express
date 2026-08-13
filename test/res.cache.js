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

  it('should coerce the max-age to a string', function (done) {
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
      res.cache(60).end();
    });

    request(app)
    .get('/')
    .expect('Cache-Control', 'public, max-age=60')
    .expect(200, done);
  })

  it('should throw when maxAgeSeconds is missing', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache();
        res.end();
      } catch (err) {
        res.status(500).end(err.constructor.name + ': ' + err.message);
      }
    });

    request(app)
    .get('/')
    .expect(500, /TypeError: Invalid max age: undefined/, done);
  })

  it('should throw when maxAgeSeconds is undefined', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache(undefined);
        res.end();
      } catch (err) {
        res.status(500).end(err.constructor.name + ': ' + err.message);
      }
    });

    request(app)
    .get('/')
    .expect(500, /TypeError: Invalid max age: undefined/, done);
  })

  it('should throw when maxAgeSeconds is an empty string', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache('');
        res.end();
      } catch (err) {
        res.status(500).end(err.constructor.name + ': ' + err.message);
      }
    });

    request(app)
    .get('/')
    .expect(500, /TypeError: Invalid max age: ""/, done);
  })

  it('should throw when maxAgeSeconds is null', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache(null);
        res.end();
      } catch (err) {
        res.status(500).end(err.constructor.name + ': ' + err.message);
      }
    });

    request(app)
    .get('/')
    .expect(500, /TypeError: Invalid max age: null/, done);
  })

  it('should throw when maxAgeSeconds is NaN', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache(NaN);
        res.end();
      } catch (err) {
        res.status(500).end(err.constructor.name + ': ' + err.message);
      }
    });

    request(app)
    .get('/')
    .expect(500, /TypeError: Invalid max age: null/, done);
  })

  it('should throw when maxAgeSeconds is not a number', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache('not-a-number');
        res.end();
      } catch (err) {
        res.status(500).end(err.constructor.name + ': ' + err.message);
      }
    });

    request(app)
    .get('/')
    .expect(500, /TypeError: Invalid max age: "not-a-number"/, done);
  })

  it('should throw when maxAgeSeconds is a non-integer number', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache(1.5);
        res.end();
      } catch (err) {
        res.status(500).end(err.constructor.name + ': ' + err.message);
      }
    });

    request(app)
    .get('/')
    .expect(500, /TypeError: Invalid max age: 1.5/, done);
  })

  it('should throw when maxAgeSeconds is negative', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache(-1);
        res.end();
      } catch (err) {
        res.status(500).end(err.constructor.name + ': ' + err.message);
      }
    });

    request(app)
    .get('/')
    .expect(500, /RangeError: Invalid max age: -1/, done);
  })

  it('should allow a max age of 0', function (done) {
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
})

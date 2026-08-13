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

  describe('when maxAgeSeconds is missing or undefined', function () {
    it('should throw a TypeError when called with no arguments', function (done) {
      var app = express();

      app.use(function (req, res) {
        try {
          res.cache();
          res.end();
        } catch (err) {
          res.status(500).send(err.constructor.name + ': ' + err.message);
        }
      });

      request(app)
      .get('/')
      .expect(500, /^TypeError: Invalid max age: undefined/, done);
    })

    it('should throw a TypeError when called with undefined', function (done) {
      var app = express();

      app.use(function (req, res) {
        try {
          res.cache(undefined);
          res.end();
        } catch (err) {
          res.status(500).send(err.constructor.name + ': ' + err.message);
        }
      });

      request(app)
      .get('/')
      .expect(500, /^TypeError: Invalid max age: undefined/, done);
    })
  })

  describe('when maxAgeSeconds is malformed', function () {
    var invalidValues = [
      { label: 'null', value: null },
      { label: 'empty string', value: '' },
      { label: 'a non-numeric string', value: 'abc' },
      { label: 'a numeric string', value: '60' },
      { label: 'NaN', value: NaN },
      { label: 'a float', value: 1.5 },
      { label: 'Infinity', value: Infinity },
      { label: 'an array', value: [60] },
      { label: 'an object', value: { maxAge: 60 } },
      { label: 'a boolean', value: true }
    ];

    invalidValues.forEach(function (testCase) {
      it('should throw a TypeError when given ' + testCase.label, function (done) {
        var app = express();
        var value = testCase.value;

        app.use(function (req, res) {
          try {
            res.cache(value);
            res.end();
          } catch (err) {
            res.status(500).send(err.constructor.name);
          }
        });

        request(app)
        .get('/')
        .expect(500, 'TypeError', done);
      })
    })
  })

  describe('when maxAgeSeconds is negative', function () {
    it('should throw a RangeError when given -1', function (done) {
      var app = express();

      app.use(function (req, res) {
        try {
          res.cache(-1);
          res.end();
        } catch (err) {
          res.status(500).send(err.constructor.name + ': ' + err.message);
        }
      });

      request(app)
      .get('/')
      .expect(500, /^RangeError: Invalid max age: -1/, done);
    })
  })
})

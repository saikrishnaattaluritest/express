'use strict'

var express = require('../')
  , request = require('supertest');

describe('res', function(){
  describe('.cache(maxAgeSeconds)', function(){
    it('should set the Cache-Control header', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(60).end();
      });

      request(app)
      .get('/')
      .expect('Cache-Control', 'public, max-age=60')
      .expect(200, done)
    })

    it('should support chaining', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(3600).status(201).end();
      });

      request(app)
      .get('/')
      .expect('Cache-Control', 'public, max-age=3600')
      .expect(201, done)
    })

    it('should overwrite a previously set Cache-Control header', function(done){
      var app = express();

      app.use(function(req, res){
        res.set('Cache-Control', 'no-store');
        res.cache(120).end();
      });

      request(app)
      .get('/')
      .expect('Cache-Control', 'public, max-age=120')
      .expect(200, done)
    })

    it('should accept a value of 0', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(0).end();
      });

      request(app)
      .get('/')
      .expect('Cache-Control', 'public, max-age=0')
      .expect(200, done)
    })

    it('should throw a TypeError when called with no argument', function(done){
      var app = express();

      app.use(function(req, res){
        try {
          res.cache();
          res.end();
        } catch (err) {
          res.status(500).send(err.constructor.name + ': ' + err.message);
        }
      });

      request(app)
      .get('/')
      .expect(500)
      .expect(/^TypeError/, done)
    })

    it('should throw a TypeError when called with undefined', function(done){
      var app = express();

      app.use(function(req, res){
        try {
          res.cache(undefined);
          res.end();
        } catch (err) {
          res.status(500).send(err.constructor.name + ': ' + err.message);
        }
      });

      request(app)
      .get('/')
      .expect(500)
      .expect(/^TypeError/, done)
    })

    it('should throw a TypeError when called with null', function(done){
      var app = express();

      app.use(function(req, res){
        try {
          res.cache(null);
          res.end();
        } catch (err) {
          res.status(500).send(err.constructor.name + ': ' + err.message);
        }
      });

      request(app)
      .get('/')
      .expect(500)
      .expect(/^TypeError/, done)
    })

    it('should throw a TypeError when called with an empty string', function(done){
      var app = express();

      app.use(function(req, res){
        try {
          res.cache('');
          res.end();
        } catch (err) {
          res.status(500).send(err.constructor.name + ': ' + err.message);
        }
      });

      request(app)
      .get('/')
      .expect(500)
      .expect(/^TypeError/, done)
    })

    it('should throw a TypeError when called with a non-numeric string', function(done){
      var app = express();

      app.use(function(req, res){
        try {
          res.cache('abc');
          res.end();
        } catch (err) {
          res.status(500).send(err.constructor.name + ': ' + err.message);
        }
      });

      request(app)
      .get('/')
      .expect(500)
      .expect(/^TypeError/, done)
    })

    it('should throw a TypeError when called with a non-integer number', function(done){
      var app = express();

      app.use(function(req, res){
        try {
          res.cache(1.5);
          res.end();
        } catch (err) {
          res.status(500).send(err.constructor.name + ': ' + err.message);
        }
      });

      request(app)
      .get('/')
      .expect(500)
      .expect(/^TypeError/, done)
    })

    it('should throw a TypeError when called with NaN', function(done){
      var app = express();

      app.use(function(req, res){
        try {
          res.cache(NaN);
          res.end();
        } catch (err) {
          res.status(500).send(err.constructor.name + ': ' + err.message);
        }
      });

      request(app)
      .get('/')
      .expect(500)
      .expect(/^TypeError/, done)
    })

    it('should throw a TypeError when called with Infinity', function(done){
      var app = express();

      app.use(function(req, res){
        try {
          res.cache(Infinity);
          res.end();
        } catch (err) {
          res.status(500).send(err.constructor.name + ': ' + err.message);
        }
      });

      request(app)
      .get('/')
      .expect(500)
      .expect(/^TypeError/, done)
    })

    it('should throw a TypeError when called with an object', function(done){
      var app = express();

      app.use(function(req, res){
        try {
          res.cache({});
          res.end();
        } catch (err) {
          res.status(500).send(err.constructor.name + ': ' + err.message);
        }
      });

      request(app)
      .get('/')
      .expect(500)
      .expect(/^TypeError/, done)
    })

    it('should throw a TypeError when called with an array', function(done){
      var app = express();

      app.use(function(req, res){
        try {
          res.cache([60]);
          res.end();
        } catch (err) {
          res.status(500).send(err.constructor.name + ': ' + err.message);
        }
      });

      request(app)
      .get('/')
      .expect(500)
      .expect(/^TypeError/, done)
    })

    it('should throw a RangeError when called with a negative integer', function(done){
      var app = express();

      app.use(function(req, res){
        try {
          res.cache(-1);
          res.end();
        } catch (err) {
          res.status(500).send(err.constructor.name + ': ' + err.message);
        }
      });

      request(app)
      .get('/')
      .expect(500)
      .expect(/^RangeError/, done)
    })
  })
})

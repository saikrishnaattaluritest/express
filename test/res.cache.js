'use strict'

var express = require('../')
  , request = require('supertest');

describe('res', function(){
  describe('.cache(maxAgeSeconds)', function(){
    it('should set the Cache-Control header', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(3600).end();
      });

      request(app)
      .get('/')
      .expect('Cache-Control', 'public, max-age=3600')
      .expect(200, done)
    })

    it('should support chaining', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(60).status(201).end();
      });

      request(app)
      .get('/')
      .expect('Cache-Control', 'public, max-age=60')
      .expect(201, done)
    })

    it('should set max-age to 0', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(0).end();
      });

      request(app)
      .get('/')
      .expect('Cache-Control', 'public, max-age=0')
      .expect(200, done)
    })

    it('should error when maxAgeSeconds is missing', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache().end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid max-age/, done)
    })

    it('should error when maxAgeSeconds is undefined', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(undefined).end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid max-age/, done)
    })

    it('should error when maxAgeSeconds is null', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(null).end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid max-age/, done)
    })

    it('should error when maxAgeSeconds is an empty string', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache('').end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid max-age/, done)
    })

    it('should error when maxAgeSeconds is a non-numeric string', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache('abc').end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid max-age/, done)
    })

    it('should error when maxAgeSeconds is NaN', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(NaN).end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid max-age/, done)
    })

    it('should error when maxAgeSeconds is not an integer', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(3.5).end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid max-age/, done)
    })

    it('should error when maxAgeSeconds is an object', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache({}).end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid max-age/, done)
    })

    it('should error when maxAgeSeconds is an array', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache([3600]).end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid max-age/, done)
    })

    it('should error when maxAgeSeconds is negative', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(-1).end();
      });

      request(app)
      .get('/')
      .expect(500, /RangeError: Invalid max-age/, done)
    })
  })
})

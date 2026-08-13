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

    it('should return itself for chaining', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(60).status(201).end();
      });

      request(app)
      .get('/')
      .expect('Cache-Control', 'public, max-age=60')
      .expect(201, done)
    })

    it('should accept 0 as max-age', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(0).end();
      });

      request(app)
      .get('/')
      .expect('Cache-Control', 'public, max-age=0')
      .expect(200, done)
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

    describe('invalid max age values', function(){
      it('should raise error for undefined max age', function(done){
        var app = express();

        app.use(function(req, res){
          res.cache(undefined).end();
        });

        request(app)
        .get('/')
        .expect(500, /Max age must be an integer/, done)
      })

      it('should raise error for null max age', function(done){
        var app = express();

        app.use(function(req, res){
          res.cache(null).end();
        });

        request(app)
        .get('/')
        .expect(500, /Max age must be an integer/, done)
      })

      it('should raise error for empty string max age', function(done){
        var app = express();

        app.use(function(req, res){
          res.cache('').end();
        });

        request(app)
        .get('/')
        .expect(500, /Max age must be an integer/, done)
      })

      it('should raise error for string max age', function(done){
        var app = express();

        app.use(function(req, res){
          res.cache('3600').end();
        });

        request(app)
        .get('/')
        .expect(500, /Max age must be an integer/, done)
      })

      it('should raise error for NaN max age', function(done){
        var app = express();

        app.use(function(req, res){
          res.cache(NaN).end();
        });

        request(app)
        .get('/')
        .expect(500, /Max age must be an integer/, done)
      })

      it('should raise error for non-integer max age', function(done){
        var app = express();

        app.use(function(req, res){
          res.cache(60.5).end();
        });

        request(app)
        .get('/')
        .expect(500, /Max age must be an integer/, done)
      })

      it('should raise error for object max age', function(done){
        var app = express();

        app.use(function(req, res){
          res.cache({}).end();
        });

        request(app)
        .get('/')
        .expect(500, /Max age must be an integer/, done)
      })

      it('should raise error for negative max age', function(done){
        var app = express();

        app.use(function(req, res){
          res.cache(-1).end();
        });

        request(app)
        .get('/')
        .expect(500, /Max age must be greater than or equal to 0/, done)
      })
    })
  })
})

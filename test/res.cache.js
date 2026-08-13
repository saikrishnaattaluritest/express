'use strict'

var express = require('..');
var request = require('supertest');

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

    it('should be chainable', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(60).status(201).end();
      });

      request(app)
      .get('/')
      .expect('Cache-Control', 'public, max-age=60')
      .expect(201, done)
    })

    it('should support a max-age of 0', function(done){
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

    it('should throw when maxAgeSeconds is missing', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache();
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid max age/, done)
    })

    it('should throw when maxAgeSeconds is undefined', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(undefined);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid max age/, done)
    })

    it('should throw when maxAgeSeconds is null', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(null);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid max age/, done)
    })

    it('should throw when maxAgeSeconds is an empty string', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache('');
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid max age/, done)
    })

    it('should throw when maxAgeSeconds is a non-numeric string', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache('abc');
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid max age/, done)
    })

    it('should throw when maxAgeSeconds is a float', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(3.5);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid max age/, done)
    })

    it('should throw when maxAgeSeconds is NaN', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(NaN);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid max age/, done)
    })

    it('should throw when maxAgeSeconds is negative', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(-1);
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /RangeError: Invalid max age/, done)
    })

    it('should throw when maxAgeSeconds is an object', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache({});
        res.end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: Invalid max age/, done)
    })
  })
})

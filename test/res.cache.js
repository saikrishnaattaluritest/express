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
      .expect(200, done);
    })

    it('should return the response for chaining', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(60).status(201).end();
      });

      request(app)
      .get('/')
      .expect('Cache-Control', 'public, max-age=60')
      .expect(201, done);
    })

    it('should accept 0 as a valid max-age', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(0).end();
      });

      request(app)
      .get('/')
      .expect('Cache-Control', 'public, max-age=0')
      .expect(200, done);
    })

    it('should floor non-integer values', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(45.9).end();
      });

      request(app)
      .get('/')
      .expect('Cache-Control', 'public, max-age=45')
      .expect(200, done);
    })

    it('should coerce numeric strings', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache('120').end();
      });

      request(app)
      .get('/')
      .expect('Cache-Control', 'public, max-age=120')
      .expect(200, done);
    })

    it('should throw when maxAgeSeconds is negative', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(-1).end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: maxAgeSeconds must be a non-negative number/, done)
    })

    it('should throw when maxAgeSeconds is not a number', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache('not-a-number').end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: maxAgeSeconds must be a non-negative number/, done)
    })

    it('should throw when maxAgeSeconds is missing', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache().end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: maxAgeSeconds argument is required to res\.cache/, done)
    })

    it('should throw when maxAgeSeconds is undefined', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(undefined).end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: maxAgeSeconds argument is required to res\.cache/, done)
    })

    it('should throw when maxAgeSeconds is null', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(null).end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: maxAgeSeconds must be a number to res\.cache/, done)
    })

    it('should throw when maxAgeSeconds is an empty string', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache('').end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: maxAgeSeconds must be a number to res\.cache/, done)
    })

    it('should throw when maxAgeSeconds is a whitespace-only string', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache('   ').end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: maxAgeSeconds must be a number to res\.cache/, done)
    })

    it('should throw when maxAgeSeconds is a boolean', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(true).end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: maxAgeSeconds must be a number to res\.cache/, done)
    })

    it('should throw when maxAgeSeconds is an object', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache({}).end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: maxAgeSeconds must be a number to res\.cache/, done)
    })

    it('should throw when maxAgeSeconds is an array', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache([3600]).end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: maxAgeSeconds must be a number to res\.cache/, done)
    })

    it('should throw when maxAgeSeconds is NaN', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(NaN).end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: maxAgeSeconds must be a non-negative number/, done)
    })

    it('should throw when maxAgeSeconds is Infinity', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(Infinity).end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: maxAgeSeconds must be a non-negative number/, done)
    })

    it('should throw when maxAgeSeconds is -Infinity', function(done){
      var app = express();

      app.use(function(req, res){
        res.cache(-Infinity).end();
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: maxAgeSeconds must be a non-negative number/, done)
    })
  })
})

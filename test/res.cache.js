'use strict'

var express = require('..');
var request = require('supertest');

describe('res.cache(maxAgeSeconds)', function(){
  it('should set the Cache-Control header', function (done) {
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

  it('should support a max-age of 0', function (done) {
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
      res.cache(3600).status(201).end();
    });

    request(app)
    .get('/')
    .expect('Cache-Control', 'public, max-age=3600')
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

  it('should throw when maxAgeSeconds is missing', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache();
        res.end();
      } catch (e) {
        res.status(500).send(e.constructor.name);
      }
    });

    request(app)
    .get('/')
    .expect(500, 'TypeError', done);
  })

  it('should throw when maxAgeSeconds is undefined', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache(undefined);
        res.end();
      } catch (e) {
        res.status(500).send(e.constructor.name);
      }
    });

    request(app)
    .get('/')
    .expect(500, 'TypeError', done);
  })

  it('should throw when maxAgeSeconds is an empty string', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache('');
        res.end();
      } catch (e) {
        res.status(500).send(e.constructor.name);
      }
    });

    request(app)
    .get('/')
    .expect(500, 'TypeError', done);
  })

  it('should throw when maxAgeSeconds is null', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache(null);
        res.end();
      } catch (e) {
        res.status(500).send(e.constructor.name);
      }
    });

    request(app)
    .get('/')
    .expect(500, 'TypeError', done);
  })

  it('should throw when maxAgeSeconds is NaN', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache(NaN);
        res.end();
      } catch (e) {
        res.status(500).send(e.constructor.name);
      }
    });

    request(app)
    .get('/')
    .expect(500, 'TypeError', done);
  })

  it('should throw when maxAgeSeconds is a non-numeric string', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache('abc');
        res.end();
      } catch (e) {
        res.status(500).send(e.constructor.name);
      }
    });

    request(app)
    .get('/')
    .expect(500, 'TypeError', done);
  })

  it('should throw when maxAgeSeconds is a float', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache(1.5);
        res.end();
      } catch (e) {
        res.status(500).send(e.constructor.name);
      }
    });

    request(app)
    .get('/')
    .expect(500, 'TypeError', done);
  })

  it('should throw when maxAgeSeconds is negative', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache(-1);
        res.end();
      } catch (e) {
        res.status(500).send(e.constructor.name);
      }
    });

    request(app)
    .get('/')
    .expect(500, 'RangeError', done);
  })

  it('should throw when maxAgeSeconds is an array', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache([60]);
        res.end();
      } catch (e) {
        res.status(500).send(e.constructor.name);
      }
    });

    request(app)
    .get('/')
    .expect(500, 'TypeError', done);
  })

  it('should throw when maxAgeSeconds is an object', function (done) {
    var app = express();

    app.use(function (req, res) {
      try {
        res.cache({});
        res.end();
      } catch (e) {
        res.status(500).send(e.constructor.name);
      }
    });

    request(app)
    .get('/')
    .expect(500, 'TypeError', done);
  })
})

'use strict'

var express = require('..');
var request = require('supertest');

describe('res', function(){
  describe('.get(field)', function(){
    it('should get the response header field', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.setHeader('Content-Type', 'text/x-foo');
        res.send(res.get('Content-Type'));
      });

      request(app)
      .get('/')
      .expect(200, 'text/x-foo', done);
    })

    it('should throw for missing header field name', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.send(res.get());
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: field argument is required to res.get/, done);
    })

    it('should throw for non-string header field name', function (done) {
      var app = express();

      app.use(function (req, res) {
        res.send(res.get(42));
      });

      request(app)
      .get('/')
      .expect(500, /TypeError: field must be a string to res.get/, done);
    })
  })
})

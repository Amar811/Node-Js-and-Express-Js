// const Emitter = require('./emitter'); this is my custom events
const Emitter = require('events'); // this is node js events
const emtr = new Emitter(); 
const events = require("./config").events;

emtr.on(events.FileOpen, function () {
  console.log('file open successfully.');
});

emtr.on(events.FileSaved, function () {
  console.log('file saved successfully.');
});

emtr.on(events.MyAge, function () {
  console.log('my age is  21 old.');
});

emtr.emit(events.FileOpen);
emtr.emit(events.FileSaved);
emtr.emit(events.MyAge);


import{EventEmitter} from 'events';

const myEmitter = new EventEmitter();      
// event register using .on() method
 myEmitter.on('event', function(){
 });
 console.log ("an event occurred");

import{EventEmitter} from 'events';

const myEmitter = new EventEmitter();      
// event register using .on() method
 myEmitter.on('event', () => {
   console.log('An event occurred!');
 });
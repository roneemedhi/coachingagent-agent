import assert from'node:assert';import{scoreLead,enquiryCheck,SLOTS}from'../src/logic.js';
assert.equal(scoreLead({"goal": "revenue", "timeline": "now", "budget": "ready"}).label,'Hot');
assert.equal(scoreLead({"goal": "explore", "timeline": "later", "budget": "free"}).label,'Cold');
assert.ok(scoreLead({"goal": "revenue", "timeline": "now", "budget": "ready"}).score>scoreLead({"goal": "explore", "timeline": "later", "budget": "free"}).score);
assert.equal(SLOTS.length,6);
assert.equal(enquiryCheck({name:'A',email:'a@b.co',message:'hi'}),true);
assert.equal(enquiryCheck({name:'A',email:'nope',message:'hi'}),false);
assert.equal(enquiryCheck(null),false);
console.log('coachingagent tests pass');

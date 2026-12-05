import test from 'node:test';
import assert from 'node:assert/strict';
import {allowedEndpoint,validateBody,validateQuery,validateVoiceConfig} from '../customer-policy.mjs';
const post=(route,body)=>validateBody(route,body,true).ok;
test('0.19.35 native Douyin panel full save and CLI paths',()=>{
 const body={masterName:'鱼',masterUid:'7702399256389125169',allowList:[],groups:[],callNames:[],browser:{kind:'edge',customPath:''},browse:{perDay:3,videosPerSession:3,mode:'http'},post:{perDay:1},video:{provider:'volc',baseURL:'https://ark.cn-beijing.volces.com/api/v3',model:'test',durationSec:5,aspectRatio:'9:16',resolution:'768P',perDay:1},comments:{perHour:4},cli:{socialBackend:'browser',binaryPath:'douyin-open-cli',authDir:'',browseText:false}};
 assert.equal(post('/channels/douyin-config',body),true);
 const preserved=validateBody('/channels/douyin-config',{video:{provider:'volc',baseURL:''}},true);
 assert.deepEqual(preserved,{ok:true,value:{video:{provider:'volc'}}});
 for(const bad of [{cli:{binaryPath:'C:\\evil.exe'}},{cli:{authDir:'C:\\private'}},{video:{baseURL:'http://127.0.0.1:18767'}},{video:{provider:'evil'}},{video:{cmd:'bad'}}])assert.equal(post('/channels/douyin-config',bad),false);
 assert.equal(post('/douyin/cli/login/begin',{force:true}),true);
 assert.equal(post('/douyin/cli/login/begin',{binaryPath:'evil.exe'}),false);
 assert.equal(allowedEndpoint('POST','/douyin/cli/login/begin',{douyinConfig:false}),false);
 assert.equal(allowedEndpoint('POST','/douyin/video-now',{douyinBrowser:false}),false);
 assert.equal(post('/douyin/video-now',{}),true);
});
test('0.19.35 voice and memory pagination',()=>{
 assert.equal(validateVoiceConfig({saveIncoming:true,desktopTts:false}),null);
 assert.notEqual(validateVoiceConfig({saveIncoming:'true'}),null);
 assert.equal(post('/voice/clear-incoming',{}),true);
 assert.equal(post('/voice/clear-incoming',{dir:'C:\\'}),false);
 for(const [route,q] of [['/bili/seen','?before=123456&limit=20'],['/inspector/person','?ownerId=user%3Amaster'],['/inspector/overview','?ownerId=self&kind=weekly&limit=100&offset=30'],['/memory/weekly/sources','?summaryId=12'],['/storage/search','?q=test&before=24'],['/chat-archive/list','?channel=private%3A123&before=34']])assert.equal(validateQuery(route,q).ok,true,route);
 assert.equal(validateQuery('/bili/social-log','?before=-1').ok,false);
 assert.equal(validateQuery('/bili/seen','?limit=51').ok,false);
});
test('0.19.35 scheduled task and prompt boundaries',()=>{
 const task={name:'提醒',prompt:'说早安',recurrence:'daily',dailyHhmm:'08:00',target:'private:123456'};
 assert.equal(post('/scheduled-tasks/create',task),true);
 assert.equal(post('/scheduled-tasks/create',{...task,target:'https://evil.example'}),false);
 assert.equal(post('/scheduled-tasks/create',{...task,cmd:'x'}),false);
 assert.equal(post('/scheduled-tasks/update',{id:1,intervalMinutes:0}),false);
 assert.equal(post('/scheduled-tasks/toggle',{id:1,enabled:true}),true);
 assert.equal(post('/prompts/save',{key:'diary',text:'自然地写日记'}),true);
 for(const key of ['antiDrift','antiDriftGroup','../private'])assert.equal(post('/prompts/save',{key,text:'x'}),false);
 for(const path of ['/storage/datadir','/storage/archived/delete','/desktop/pet-token','/life/interaction','/update/apply','/sessions/workspace'])assert.equal(allowedEndpoint('POST',path),false,path);
 assert.equal(allowedEndpoint('GET','/life/context'),false);
 assert.equal(post('/sessions/reset',{channelId:'private:12345'}),true);
 assert.equal(post('/relay/config',{enabled:true,allowList:['qq:12345'],perDay:5}),true);
});

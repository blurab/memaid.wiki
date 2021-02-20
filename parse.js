const fs = require('fs');
const _ = require('lodash')
const https = require('https')
const out = fs.createWriteStream('out.md');

function title(mess,level) {
	let m = ''
	let i
	for(i = 0 ; i < level ; i++) m+='#'
	m += ' ' + mess
 	console.log(m);
 	out.write(m+'\n')
}

function image(url) {
	console.log('![]('+url+')')
	out.write('![]('+url+')\n')
}

function text(data){
	console.log(data)
	out.write(data+'\n')
}

function parseBlocks(blocks) {
	_.forEach(blocks, function(value, key) {
	  
		if (value.type==="image") {
			if (value.data === undefined || value.data.length === 0) return
			//"data": "//s3.amazonaws.com/user-content.stoplight.io/13791/1612443059342"
			let name = value.data.replace(/\//g, '_')

			const file = fs.createWriteStream(name);
			image(name)
			/*const request = https.get("https:"+value.data, function(response) {
			  response.pipe(file);
			});*/
		}
		else  if (value.type==="text") {
			text(value.data)
		}


	});
}

function parseChildrens(data,level) {
	if (data === undefined) return

	_.forEach(data, function(value, key) {
	  title(value.title,level)
	  parseBlocks(value.data.blocks)
	  parseChildrens(value.data.children,level+1)
	});
}

function parsePages(data,level) {
	if (data === undefined) return
	  _.forEach(data, function(value, key) {
	 // print(key,level)
	  parseChildrens(value.data.children,level+1)
	});
}


try {
    let data = JSON.parse(fs.readFileSync('./checkout.json', 'utf8'));
    
    parsePages(data.pages,0)
    //console.log(data);
} catch (e) {
    console.log(e);
}
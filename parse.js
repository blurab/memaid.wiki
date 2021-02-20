const fs = require('fs');
const _ = require('lodash')
const https = require('https')
let out //= fs.createWriteStream('out.md');

function title(mess,level) {

	if (level <= 2){
		out = fs.createWriteStream(mess+'.md');
	}else{
		let m = ''
		let i
		for(i = 0 ; i < (level-2) ; i++) m+='#'
		m += ' ' + mess
	 	console.log(mess,m);
	 	out.write(m+'\n')
	}
	
 	 

}

function image(url) {
	console.log('![]('+url+')')
	out.write('![]('+url+')\n')
}

function text(data,level){
	// console.log(data)
	//out.write(data+'\n')

	let m = ''
	let i
	for(i = 0 ; i < (level-2) ; i++) m+='#'

	const arr = data.replace(/\r\n/g,'\n').split('\n');

    for(let i of arr) {
    	let n = i
        if (i.startsWith('#')){ i=m+i
        	console.log(n,i)
        }
        out.write(i+'\n')
    }
}

function parseBlocks(blocks,level) {
	_.forEach(blocks, function(value, key) {
	  
		if (value.type==="image") {
			if (value.data === undefined || value.data.length === 0) return
			//"data": "//s3.amazonaws.com/user-content.stoplight.io/13791/1612443059342"
			let name = value.data.replace(/\//g, '_')

			//const file = fs.createWriteStream(name);
			image(name)
			/*const request = https.get("https:"+value.data, function(response) {
			  response.pipe(file);
			});*/
		}
		else  if (value.type==="text") {
			text(value.data,level)
		}


	});
}

function parseChildrens(data,level) {
	if (data === undefined) return

	_.forEach(data, function(value, key) {
	  title(value.title,level)
	  parseBlocks(value.data.blocks,level	)
	  parseChildrens(value.data.children,level+1,value.title)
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
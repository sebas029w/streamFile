const  fs = require(`fs`);

const readeFile = fs.createReadStream("src/lorem.txt" ,{encoding: `utf-8`});
const writarFile = fs.createWriteStream(`newLorem.txt`);

readeFile.on(`data`, chunk => {
    console.log(`CHunck: ${chunk}`);
    writarFile.write(chunk);
});

readeFile.on(`end`,()=>{
    console.log(`Termino la lectura del archivo`);
    writarFile.end();
});
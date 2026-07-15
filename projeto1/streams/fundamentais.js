

//process.stdin.pipe(process.stdout);

import { Readable, Writable, Transform } from "node:stream";

// lê
class OneToHoundredStream extends Readable {

    index = 0;

    _read() {
        setTimeout(() => {
            const i = this.index++;
            if (i > 100) {
                this.pipe(null)
            }
            else {
                const buf = Buffer.from(String(i));
                this.push(buf);
            }
        }, 1000);
    }

}

// transforma
class InverseNumberStream extends Transform {
    _transform(chunk, encoding, callback) {
        const transformed = Number(chunk.toString()* -1);

        callback(null, Buffer.from(String(transformed)));
    }
}

// escreve
class MultiplyByStream extends Writable {
    _write(chunk, encoding, callback){
    console.log(Number(chunk.toString()) * 10);
    callback();
    }
}

new OneToHoundredStream()
.pipe(new InverseNumberStream())
.pipe(new MultiplyByStream());


//process.stdin.pipe(process.stdout);

import { Readable } from "node:stream";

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

new OneToHoundredStream().pipe(process.stdout)
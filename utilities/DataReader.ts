import * as fs from 'node:fs';

export class DataReader {

    static readJson(filePath: string) {

        const fileContent = fs.readFileSync(
            filePath, 'utf-8'
        );

        return JSON.parse(fileContent);
    }
}
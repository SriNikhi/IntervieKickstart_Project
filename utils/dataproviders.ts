import fs from 'fs';
import { parse } from 'csv-parse/sync';

export class DataProvider {

    /**
     * Reads and parses data from a JSON file synchronously.
     * @param filePath The absolute path to the target .json file.
     */
     static getTestDataFromJson(filepath1: string) : any {
        //const jsonfilepath = "testdata/eventdata.json";// path of json file-> used mostly for api calls
        const eventTestData1:any = JSON.parse(fs.readFileSync(filepath1, 'utf-8'));
        
         return eventTestData1;
     }

     static getTestDataFromCsv(filePath: string) {
        //const csvfilepath = "testdata/eventdata.csv";// path of json file-> used mostly for api calls
        let eventTestDataRecords:any = JSON.parse(fs.readFileSync(filepath, 'utf-8'), { columns: true, skip_empty_lines: true, });
        
         return eventTestDataRecords;
     }
   
        
}
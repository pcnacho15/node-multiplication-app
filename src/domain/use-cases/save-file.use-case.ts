import fs from 'fs';

export interface SaveFileUseCase {
  execute: (options: Options) => boolean;
}

export interface Options {
    fileName : string
    fileContent: string;
    fileDestination: string;
}

export class SaveFile implements SaveFileUseCase {
    constructor(
        /**  DI - Dependency Injection */
    ) {}

    execute({ 
        fileName, 
        fileContent, 
        fileDestination
    }: Options ) : boolean {

        try {
            fs.mkdirSync(fileDestination, { recursive: true });
            fs.writeFileSync(`${ fileDestination }/${ fileName }.txt`, fileContent);

            return true;
        } catch (error) {
            console.error(error);
            return false;
        }

    }

}
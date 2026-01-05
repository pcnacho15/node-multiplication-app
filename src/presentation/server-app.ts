import { CreateTable } from "../domain/use-cases/create-table.use-case";
import { SaveFile } from "../domain/use-cases/save-file.use-case";

interface RunOptions {
  base: number;
  limit: number;
  show: boolean;
  fileName: string;
  fileDestination: string;
}

export class ServerApp {
  static run({ base, limit, show: showTable, fileName, fileDestination }: RunOptions) {
    console.log("Server running...");
    const table = new CreateTable().execute({ b: base, l: limit });
    const wasCreatedFile = new SaveFile().execute({
      fileName: `${fileName}-${base}`,
      fileContent: table,
      fileDestination
    });

    if (showTable) {
      console.log(table);
    }

    wasCreatedFile
      ? console.log("File created success")
      : console.error("Error creating file");
  }
}

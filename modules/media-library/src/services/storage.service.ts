import * as fs from 'fs';
import * as path from 'path';

export class StorageService {
  static getStoragePath(subfolder: string = 'videos'): string {
    const dir = path.join(process.cwd(), 'storage', subfolder);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    return dir;
  }
}

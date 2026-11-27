import { Service } from '@angular/core';

@Service()
export class Electron {

  async exit() {
    return await (window as any).electronAPI.exit();
  }

}

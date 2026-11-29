import { Service } from '@angular/core';

@Service()
export class Electron {

  async exit() {
    return await (window as any).electronAPI.exit();
  }

  async downloadImage(data: { name: string,url: string}) {
    return await (window as any).electronAPI.downloadImage(data);
  }

  async openExternal(url: string) {
    return await (window as any).electronAPI.openExternal(url);
  }

  async getAboutData() {
    return await (window as any).electronAPI.getAboutData();
  }


}

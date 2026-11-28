import { Service,signal } from '@angular/core';

interface DownloadPopup {
  name: string,
  url: string
}

@Service()
export class Download {
  public currentDownloads = signal<DownloadPopup[]>([]);
  constructor() {}
}

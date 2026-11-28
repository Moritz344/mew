import { Component,signal,inject } from '@angular/core';
import { Electron } from '../electron';
import { DownloadPopup } from './download-popup/download-popup';
import { Download } from './download-popup/download';
import { Menu } from './menu/menu';
import { Api } from '../api'
import { Settings } from '../settings';

@Component({
  imports: [Menu,DownloadPopup],
  selector: 'app-topbar',
  styleUrl: './topbar.css',
  templateUrl: './topbar.html',
})
export class Topbar {
  public electron = inject(Electron)
  public api = inject(Api);
  public downloadService = inject(Download);
  public settings = inject(Settings);

  public menuSelected = signal<boolean>(false);
  public showLeftOptions = signal<boolean>(false);
  public showInfo = signal<boolean>(false);

  public readonly maxUrlLength = 30;
  public slicedImageUrl = signal<string>("");

  constructor() {}

  ngOnInit(): void {}

  onMinimize() {}

  async onRandomImage() {
    this.settings.isLoading.set(true)
    this.settings.initRandomCat();
  }

  async onDownload() {
    const url = this.settings.currentCatImageData().url;
    const id = this.settings.currentCatImageData().id;
    this.downloadService.currentDownloads.update(x => [...x,{name: id,url: url}])
    await this.electron.downloadImage({ name: id,url: url});
  }

  onCloseDownloadPopup(popup: any) {
    this.downloadService.currentDownloads.update(downloads =>
      downloads.filter((x: any) => x !== popup)
    );
  }


  onInfo() {
    this.showInfo.update(x => !x)
    if (this.settings.currentCatImageData().url.length > this.maxUrlLength) {
      this.slicedImageUrl.set(this.settings.currentCatImageData().url.slice(0,this.maxUrlLength))
    }
  }

  onOpenImageUrl() {
    this.electron.openExternal(this.settings.currentCatImageData().url)
  }

  onOpenApiUrl() {
    this.electron.openExternal(this.api.baseUrl());
  }

  onMenu() {
    this.menuSelected.update(x => !x);
  }

  onClose() {
    this.electron.exit();
  }
}

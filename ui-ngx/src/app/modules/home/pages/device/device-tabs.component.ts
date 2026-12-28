///
/// Copyright © 2016-2025 The Thingsboard Authors
///
/// Licensed under the Apache License, Version 2.0 (the "License");
/// you may not use this file except in compliance with the License.
/// You may obtain a copy of the License at
///
///     http://www.apache.org/licenses/LICENSE-2.0
///
/// Unless required by applicable law or agreed to in writing, software
/// distributed under the License is distributed on an "AS IS" BASIS,
/// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
/// See the License for the specific language governing permissions and
/// limitations under the License.
///

import { Component } from "@angular/core";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { DeviceInfo } from "@shared/models/device.models";
import { EntityTabsComponent } from "../../components/entity/entity-tabs.component";
import { EntityId } from "@shared/models/id/entity-id";
import { DeviceService } from "@core/http/device.service";
import { DialogService } from "@core/services/dialog.service";
import { TranslateService } from "@ngx-translate/core";
import { DatePipe } from "@angular/common";

@Component({
  selector: "tb-device-tabs",
  templateUrl: "./device-tabs.component.html",
  styleUrls: [],
})
export class DeviceTabsComponent extends EntityTabsComponent<DeviceInfo> {
  ownerId: EntityId;

  constructor(
    protected store: Store<AppState>,
    private deviceService: DeviceService,
    private dialogService: DialogService,
    private translate: TranslateService,
    private datePipe: DatePipe
  ) {
    super(store);
  }

  ngOnInit() {
    super.ngOnInit();
  }

  protected setEntity(entity: DeviceInfo) {
    this.ownerId =
      entity.customerId.id !== this.nullUid
        ? entity.customerId
        : entity.tenantId;
    super.setEntity(entity);
  }

  pingDevice($event: Event) {
    if ($event) {
      $event.stopPropagation();
    }

    this.deviceService.pingDevice(this.entity.id.id).subscribe(
      (response) => {
        const statusIcon = response.reachable ? "✓" : "✗";
        const statusText = response.reachable
          ? this.translate.instant("device.ping.reachable")
          : this.translate.instant("device.ping.unreachable");

        let message = `<div><strong>${statusIcon} ${statusText}</strong></div>`;
        message += `<div><strong>Device ID:</strong> ${response.deviceId}</div>`;

        if (response.lastSeen) {
          const lastSeenDate = new Date(response.lastSeen);
          const formattedDate = this.datePipe.transform(lastSeenDate, "medium");
          message += `<div><strong>Last Seen:</strong> ${formattedDate}</div>`;
        } else {
          message += `<div><strong>Last Seen:</strong> Never</div>`;
        }

        this.dialogService
          .alert(
            this.translate.instant("device.ping.title"),
            message,
            this.translate.instant("action.close"),
            true
          )
          .subscribe();
      },
      (error) => {
        this.dialogService
          .alert(
            this.translate.instant("device.ping.error-title"),
            this.translate.instant("device.ping.error-message"),
            this.translate.instant("action.close"),
            true
          )
          .subscribe();
      }
    );
  }
}

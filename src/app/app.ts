import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MsalBroadcastService, MsalService } from '@azure/msal-angular';
import { EventMessage, EventType, AuthenticationResult } from '@azure/msal-browser';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: '<router-outlet />'
})
export class App implements OnInit {
  private msal = inject(MsalService);
  private broadcast = inject(MsalBroadcastService);

  ngOnInit(): void {
    this.msal.instance.initialize().then(() => {
      this.msal.instance.handleRedirectPromise().then(result => {
        if (result) {
          this.msal.instance.setActiveAccount(result.account);
        } else {
          const accounts = this.msal.instance.getAllAccounts();
          if (accounts.length > 0) {
            this.msal.instance.setActiveAccount(accounts[0]);
          }
        }
      });
    });

    this.broadcast.msalSubject$
      .pipe(filter((msg: EventMessage) => msg.eventType === EventType.LOGIN_SUCCESS))
      .subscribe((msg: EventMessage) => {
        const result = msg.payload as AuthenticationResult;
        this.msal.instance.setActiveAccount(result.account);
      });
  }
}

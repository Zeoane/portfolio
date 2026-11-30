import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of, timeout } from 'rxjs';

interface DnsAnswer {
  type: number;
  data: string;
}

interface DnsResponse {
  Status: number;
  Answer?: DnsAnswer[];
}

/** Cloudflare DNS over HTTPS endpoint. */
const DNS_URL = 'https://cloudflare-dns.com/dns-query';
const MX_RECORD = 15;
const NO_SUCH_DOMAIN = 3;

/** Checks via DNS whether the domain of an email address can receive mail. */
@Injectable({ providedIn: 'root' })
export class EmailDomainCheck {
  private readonly http = inject(HttpClient);

  /** Emits false only if the domain has no mail server. Lookup errors emit true. */
  acceptsMail(email: string): Observable<boolean> {
    const domain = email.trim().split('@').pop() ?? '';
    const headers = new HttpHeaders({ accept: 'application/dns-json' });
    const params = { name: domain, type: 'MX' };
    return this.http.get<DnsResponse>(DNS_URL, { headers, params }).pipe(
      timeout(4000),
      map((response) => this.hasMailServer(response)),
      catchError(() => of(true)),
    );
  }

  /** Reads the DNS answer: an unknown domain or one without MX record has no mail server. */
  private hasMailServer(response: DnsResponse): boolean {
    if (response.Status === NO_SUCH_DOMAIN) return false;
    if (response.Status !== 0) return true;
    const records = (response.Answer ?? []).filter((answer) => answer.type === MX_RECORD);
    return records.some((record) => !record.data.trim().endsWith(' .'));
  }
}

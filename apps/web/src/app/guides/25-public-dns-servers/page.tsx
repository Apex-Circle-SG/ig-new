import type { Metadata } from 'next';
import Link from 'next/link';
import GuideArticle from '../../../components/guide-article';

export const metadata: Metadata = {
  title: '25 public DNS servers',
  description:
    '25 free public DNS resolvers compared: Cloudflare 1.1.1.1, Google 8.8.8.8, Quad9 9.9.9.9 and 22 more, with the primary IPv4 address of each provider and what it filters or protects.',
  alternates: { canonical: '/guides/25-public-dns-servers/' },
};

const SERVERS: { n: string; provider: string; ip: string; features: string }[] = [
  { n: '01', provider: 'Cloudflare', ip: '1.1.1.1', features: 'Unfiltered' },
  { n: '02', provider: 'Google DNS', ip: '8.8.8.8', features: 'DNSSEC, DoH' },
  { n: '03', provider: 'Quad9', ip: '9.9.9.9', features: 'Malware Block' },
  { n: '04', provider: 'OpenDNS FamilyShield', ip: '208.67.222.123', features: 'Adult Filter' },
  { n: '05', provider: 'AdGuard DNS', ip: '94.140.14.14', features: 'Ads, Trackers' },
  { n: '06', provider: 'Control D', ip: '76.76.2.2', features: 'Ads, Trackers' },
  { n: '07', provider: 'CleanBrowsing', ip: '185.228.168.9', features: 'Threat Block' },
  { n: '08', provider: 'DNS4EU', ip: '86.54.11.1', features: 'EU, Threat Block' },
  { n: '09', provider: 'Gcore DNS', ip: '95.85.95.85', features: 'Anycast' },
  { n: '10', provider: 'DNS.SB', ip: '185.222.222.222', features: 'DNSSEC' },
  { n: '11', provider: 'CIRA Canadian Shield', ip: '149.112.121.20', features: 'Canada Only, Threats' },
  { n: '12', provider: 'AliDNS', ip: '223.5.5.5', features: 'DoH, DoT' },
  { n: '13', provider: 'Yandex DNS', ip: '77.88.8.88', features: 'Malware, Fraud' },
  { n: '14', provider: 'TWNIC Quad101', ip: '101.101.101.101', features: 'Global Nodes' },
  { n: '15', provider: 'DNSPod', ip: '119.29.29.29', features: 'Anycast, ECS' },
  { n: '16', provider: 'Hurricane Electric', ip: '74.82.42.42', features: 'DoH, DoQ' },
  { n: '17', provider: 'CZ.NIC ODVR', ip: '193.17.47.1', features: 'DNSSEC' },
  { n: '18', provider: 'DNS.WATCH', ip: '84.200.69.80', features: 'No Logging' },
  { n: '19', provider: 'Alternate DNS', ip: '76.76.19.19', features: 'Ad Block' },
  { n: '20', provider: 'Freifunk München', ip: '5.1.66.255', features: 'DoH, DoT' },
  { n: '21', provider: 'DNS Forge', ip: '176.9.93.198', features: 'Ads, Malware' },
  { n: '22', provider: 'DNS4All', ip: '194.0.5.3', features: 'DoQ, Beta' },
  { n: '23', provider: '114DNS', ip: '114.114.114.119', features: 'Threat Block' },
  { n: '24', provider: '360 Secure DNS', ip: '101.226.4.6', features: 'DoH, DoT' },
  { n: '25', provider: 'Njalla DNS', ip: '95.215.19.53', features: 'No Logging' },
];

export default function PublicDnsServers() {
  return (
    <GuideArticle
      description={"25 free public DNS resolvers compared: Cloudflare 1.1.1.1, Google 8.8.8.8, Quad9 9.9.9.9 and 22 more, with each provider's primary IPv4 address and what it filters or protects."}
      canonical={"/guides/25-public-dns-servers/"}
      title="25 public DNS servers"
      answer={<>
        <strong>Answer first:</strong> This page lists 25 free public DNS
        resolvers with the primary IPv4 address of each provider and what it does:
        unfiltered speed, malware blocking, ad and tracker filtering, or no
        logging. Your resolver sees every domain you look up, so the choice is
        worth making deliberately rather than leaving the default your network
        came with.
      </>}
    >
      <h2>The 25 servers</h2>
      <p>
        Each row shows the primary IPv4 address of each provider. Most providers
        publish a second address as well, so check the provider documentation
        before putting an address in a router.
      </p>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>DNS Provider</th>
            <th>IPv4 Address</th>
            <th>Features</th>
          </tr>
        </thead>
        <tbody>
          {SERVERS.map((s) => (
            <tr key={s.n}>
              <td>{s.n}</td>
              <td>{s.provider}</td>
              <td>{s.ip}</td>
              <td>{s.features}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>How to choose one</h2>
      <p>
        Start from what you want the resolver to do. If you want nothing
        filtered, Cloudflare 1.1.1.1 and Google 8.8.8.8 are the usual
        defaults. If you want malicious domains blocked, Quad9, CleanBrowsing
        and CIRA Canadian Shield filter at the resolver. If you want ads and
        trackers filtered, AdGuard DNS, Control D and Alternate DNS do that.
        If you want no logging, DNS.WATCH and Njalla DNS state that they keep
        no logs. DoH, DoT and DoQ in the features column mean the resolver
        also offers encrypted DNS, so lookups are not sent in plain text.
      </p>
      <h2>Frequently asked questions</h2>
      <h3>What does a DNS resolver see?</h3>
      <p>
        Every domain name your device looks up, which is effectively every
        site and service you visit. That is why the resolver choice matters
        for privacy as well as for speed and filtering.
      </p>
      <h3>Do I need to change anything else to use one?</h3>
      <p>
        No. You set the resolver address in your device or router network
        settings and lookups go there instead of your network default. Keep a
        note of the old address so you can switch back.
      </p>
      <h3>Are these addresses permanent?</h3>
      <p>
        Not necessarily. Providers can change addresses, retire a tier, or
        change what a tier filters. Verify the address in the provider
        documentation before committing it to a router.
      </p>
      <h2>Source and limits</h2>
      <p>
        Table transcribed from a 25-provider list published 23 December 2026.
        Two addresses were spot-checked against provider documentation the
        same day: CIRA Canadian Shield 149.112.121.20 is the Protected tier
        (malware and phishing protection), and 114DNS 114.114.114.119 is the
        Safe edition (phishing, virus and trojan blocking). Features are the
        short labels each provider uses; they are not independent test results.
      </p>
      <p>
        <Link href="/library/?tools=Security">Security tools library</Link>
        {' '}· <Link href="/calculators/">All calculators</Link>
        {' '}· <Link href="/guides/">All guides</Link>
      </p>
    </GuideArticle>
  );
}

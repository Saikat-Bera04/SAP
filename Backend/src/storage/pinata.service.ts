import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PinataService {
  private readonly logger = new Logger(PinataService.name);
  private jwt?: string;
  private isConfigured: boolean = false;

  constructor(private readonly configService: ConfigService) {
    this.jwt = this.configService.get<string>('app.ipfs.pinataJwt');
    if (this.jwt && this.jwt !== 'your-pinata-jwt-token') {
      this.isConfigured = true;
      this.logger.log('Pinata IPFS service initialized successfully');
    } else {
      this.logger.warn('PINATA_JWT not configured. IPFS module will use simulated CID hashes.');
    }
  }

  /**
   * Pin JSON object to Pinata IPFS.
   */
  async pinJSONToIPFS(body: any, metadataName?: string): Promise<string> {
    if (!this.isConfigured || !this.jwt) {
      const mockCid = `Qm${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
      this.logger.log(`Simulating Pinata upload -> CID: ${mockCid}`);
      return mockCid;
    }

    try {
      const res = await fetch('https://api.pinata.cloud/pinning/pinJSONToIPFS', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.jwt}`,
        },
        body: JSON.stringify({
          pinataContent: body,
          pinataMetadata: { name: metadataName || `SAP-Result-${Date.now()}` },
        }),
      });

      if (!res.ok) {
        throw new Error(`Pinata API returned status ${res.status}`);
      }

      const data = await res.json();
      this.logger.log(`Successfully pinned JSON to IPFS -> CID: ${data.IpfsHash}`);
      return data.IpfsHash;
    } catch (error: any) {
      this.logger.error(`Pinata upload error: ${error.message}`);
      throw new Error(`Failed to upload to IPFS: ${error.message}`);
    }
  }

  /**
   * Get IPFS gateway URL for CID.
   */
  getGatewayUrl(cid: string): string {
    const gateway = this.configService.get<string>('app.ipfs.gateway') || 'https://gateway.pinata.cloud/ipfs';
    return `${gateway}/${cid}`;
  }
}

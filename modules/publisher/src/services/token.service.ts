export class TokenService {
  static isTokenExpired(expiresAt: string | Date): boolean {
    return new Date(expiresAt).getTime() <= Date.now();
  }

  static refreshOAuthToken(platform: string, refreshToken: string): string {
    // Standalone mock refresh token generator
    return `refreshed_token_${platform}_${Date.now()}`;
  }
}

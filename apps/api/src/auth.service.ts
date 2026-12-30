import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { DatabaseService } from './database.service';
export type LabPrincipal = { sub: number; tenantId: number; role: string };
@Injectable()
export class AuthService {
  constructor(private readonly db: DatabaseService) {}
  async login(email: string, password: string) {
    const result = await this.db.query<{id:number;tenant_id:number;role:string;password_hash:string}>(
      'SELECT id, tenant_id, role, password_hash FROM users WHERE email = $1', [email],
    );
    const user = result.rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) throw new UnauthorizedException('Invalid credentials');
    const accessToken = jwt.sign({ sub: user.id, tenantId: user.tenant_id, role: user.role }, process.env.JWT_SECRET || 'local-lab-secret-change-before-use', { expiresIn: '2h' });
    return { accessToken, tokenType: 'Bearer', expiresIn: 7200 };
  }
  verify(token: string): LabPrincipal {
    try { return jwt.verify(token, process.env.JWT_SECRET || 'local-lab-secret-change-before-use') as LabPrincipal; }
    catch { throw new UnauthorizedException('Invalid or expired token'); }
  }
}

import { CanActivate, Controller, Get, Param, Patch, Body, Req, UseGuards, UnauthorizedException, Injectable, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { AuthService, LabPrincipal } from '../auth.service';
import { DatabaseService } from '../database.service';
type AuthRequest = Request & { principal: LabPrincipal };
@Injectable()
export class JwtLabGuard implements CanActivate {
  constructor(private readonly auth: AuthService) {}
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<AuthRequest>();
    const header = request.headers.authorization || '';
    if (!header.startsWith('Bearer ')) throw new UnauthorizedException();
    request.principal = this.auth.verify(header.slice(7));
    return true;
  }
}
@Controller('labs/access-control')
@UseGuards(JwtLabGuard)
export class AccessControlController {
  constructor(private readonly db: DatabaseService) {}

  // LEVEL 01: Missing owner scope on read.
  @Get('level-1/documents/:id')
  async level1(@Param('id') id: string) {
    const result = await this.db.query('SELECT id,title,body,owner_id AS "ownerId" FROM documents WHERE id=$1',[id]);
    return result.rows[0] || null;
  }

  // LEVEL 02: A caller-controlled query parameter is treated as the owner identity.
  @Get('level-2/documents/:id')
  async level2(@Param('id') id: string, @Req() req: AuthRequest) {
    const ownerId = req.query.ownerId || req.principal.sub;
    const result = await this.db.query('SELECT id,title,body,owner_id AS "ownerId" FROM documents WHERE id=$1 AND owner_id=$2',[id,ownerId]);
    return result.rows[0] || null;
  }

  // LEVEL 03: Authenticated update is not scoped to the caller's owned resources.
  @Patch('level-3/documents/:id')
  async level3(@Param('id') id: string, @Body() body: {title?:string;body?:string}) {
    const result = await this.db.query(
      'UPDATE documents SET title=COALESCE($2,title),body=COALESCE($3,body) WHERE id=$1 RETURNING id,title,body,owner_id AS "ownerId"',
      [id,body.title ?? null,body.body ?? null],
    );
    return result.rows[0] || null;
  }

  // LEVEL 04: The document is not constrained to the project in the route.
  @Get('level-4/projects/:projectId/documents/:documentId')
  async level4(@Param('projectId') projectId: string, @Param('documentId') documentId: string) {
    const result = await this.db.query('SELECT id,project_id AS "projectId",title,body FROM documents WHERE id=$1',[documentId]);
    return result.rows[0] || null;
  }

  // LEVEL 05: Tenant scope is accepted from the URL, not the verified principal.
  @Get('level-5/tenants/:tenantId/documents/:id')
  async level5(@Param('tenantId') tenantId: string, @Param('id') id: string) {
    const result = await this.db.query('SELECT id,tenant_id AS "tenantId",title,body FROM documents WHERE id=$1 AND tenant_id=$2',[id,tenantId]);
    return result.rows[0] || null;
  }
}

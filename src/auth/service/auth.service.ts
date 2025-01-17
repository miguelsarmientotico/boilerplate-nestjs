import { Injectable } from '@nestjs/common';
import { UserService } from 'src/modules/user/service/user.service';
import { JwtService } from '@nestjs/jwt';
import { User } from 'src/core/domain/entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(username: string, password: string): Promise<any> {
    //
    const user = await this.userService.findByUsername(username);
    if (user && user.password === password) {
      const result: Omit<typeof user, 'password'> = user;
      return result;
    }
    return null;
  }

  async validateUserById(userId: number): Promise<any> {
    return this.userService.findById(userId);
  }

  async validateGoogleUser(user: any): Promise<any> {
    //
    const userFromDb = await this.userService.findById(1);
    return userFromDb;
  }

  async login(user: Partial<User>) {
    const payload = {
      sub: user.id,
      username: user.username,
      name: user.name,
      paternal_surname: user.paternalSurname,
      maternal_surname: user.maternalSurname,
      email: user.email,
      roles: user.roles,
    };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}

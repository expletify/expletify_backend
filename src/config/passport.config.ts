import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import { CacheService, UserService } from '@services';
import { container } from 'tsyringe';
import { UserResponseDTO } from '@dtos/response';
import { AccountService } from '@services/account.service';

const userService = container.resolve(UserService);
const accountService = container.resolve(AccountService);
const cacheService = container.resolve(CacheService);

passport.use(
  new LocalStrategy(
    {
      usernameField: 'email',
      passwordField: 'password',
    },
    async (username, password, done) => {
      try {
        const userOrError = await accountService.authenticateUser({ email: username, password });

        if (userOrError instanceof UserResponseDTO) {
          return done(null, userOrError);
        }

        return done(userOrError, undefined);
      } catch (err) {
        return done(err);
      }
    },
  ),
);

passport.serializeUser((user, done) => {
  done(null, (user as UserResponseDTO).id);
});

passport.deserializeUser(async (id: string, done) => {
  try {
    const user = await userService.getById(id);
    if (user instanceof UserResponseDTO) {
      done(null, user);
    } else {
      done(null, false);
    }
  } catch (err) {
    done(err);
  }
});

const opts = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET,
};

passport.use(
  new JwtStrategy(opts, async ({ id: userId }, done) => {
    try {
      let user = cacheService.get<Partial<UserResponseDTO>>(`jwt_key_${userId}`);

      let fetchedUser: UserResponseDTO | Error;
      if (!user) {
        fetchedUser = await userService.getById(userId);

        if (fetchedUser instanceof UserResponseDTO) {
          user = fetchedUser;
          cacheService.set(`jwt_key_${user.id}`, fetchedUser);
        }
      }

      if (user) {
        return done(null, user);
      } else {
        return done(null, false);
      }
    } catch (err) {
      return done(err, false);
    }
  }),
);

export { passport as passportConfigured };

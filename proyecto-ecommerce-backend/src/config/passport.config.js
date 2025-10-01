import passport from 'passport';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import dotenv from 'dotenv';

dotenv.config();

const initializePassport = () => {
  const secretKey = process.env.JWT_SECRET;

  if (!secretKey) {
    console.error('❌ ERROR: JWT_SECRET no está definido en .env');
    process.exit(1);
  }

  passport.use(
    'jwt',
    new JwtStrategy(
      {
        jwtFromRequest: ExtractJwt.fromExtractors([
          (req) => req?.cookies?.token,
        ]),
        secretOrKey: secretKey,
      },
      async (jwt_payload, done) => {
        try {
          return done(null, jwt_payload);
        } catch (error) {
          return done(error);
        }
      }
    )
  );
};

export default initializePassport;




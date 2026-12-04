export function verifyFirebaseToken(auth) {
  return async (req, res, next) => {
    const token = req.get('Authorization')?.match(/^Bearer\s+(\S+)$/i)?.[1];
    if (!token) return res.status(401).json({ error: 'Bearer ID token required' });

    try {
      req.auth = await auth.verifyIdToken(token);
    } catch {
      return res.status(401).json({ error: 'Invalid ID token' });
    }

    return next();
  };
}

import {useEffect, useState} from 'react';
import {assetUrl} from '../utils/assets';
import {getLocalMediaObjectUrl} from '../utils/localMediaStore';

/**
 * Resolves either a browser-local IndexedDB media blob (`localMediaId`)
 * or a deployed static asset path inside `public/` (`staticPath`).
 */
export function useResolvedAssetUrl(
  staticPath: string | null | undefined,
  localMediaId?: string | null,
): string | null {
  const [localUrl, setLocalUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    if (!localMediaId) {
      setLocalUrl(null);
      return;
    }

    getLocalMediaObjectUrl(localMediaId).then((url) => {
      if (active) {
        setLocalUrl(url);
      }
    });

    return () => {
      active = false;
    };
  }, [localMediaId]);

  if (localMediaId && localUrl) {
    return localUrl;
  }
  if (staticPath) {
    return assetUrl(staticPath);
  }
  return null;
}

import React from 'react';
import { photoSrcSet, photoUrl } from '../utils/trips';

/** A trip photo at its natural ratio, or filling its box when given object-cover classes. */
const TripPhoto = ({ tripId, photo, sizes, priority = false, className = '', alt = photo.alt }) => (
  <img
    src={photoUrl(tripId, photo)}
    srcSet={photoSrcSet(tripId, photo)}
    sizes={sizes}
    width={photo.w}
    height={photo.h}
    alt={alt}
    loading={priority ? 'eager' : 'lazy'}
    decoding="async"
    className={className}
  />
);

export default TripPhoto;

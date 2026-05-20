import { useId } from 'react';

interface IconProps {
  size?: number;
  style?: React.CSSProperties;
  className?: string;
  color?: string;
}

export function LinkedinLogo({ size = 24, style, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" style={{ display: 'inline-block', verticalAlign: 'middle', ...style }} className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M16.332,11.988C17.643,11.988 18.704,13.051 18.704,14.358C18.704,15.668 17.643,16.732 16.332,16.732C15.019,16.732 13.957,15.668 13.957,14.358C13.957,13.051 15.019,11.988 16.332,11.988ZM14.283,18.528L18.38,18.528L18.38,31.69L14.283,31.69L14.283,18.528Z" fill="currentColor"/>
      <path d="M20.947,18.528L24.871,18.528L24.871,20.329L24.925,20.329C25.472,19.293 26.807,18.203 28.799,18.203C32.941,18.203 33.705,20.927 33.705,24.471L33.705,31.69L29.617,31.69L29.617,25.291C29.617,23.764 29.587,21.801 27.49,21.801C25.361,21.801 25.036,23.463 25.036,25.18L25.036,31.69L20.947,31.69L20.947,18.528Z" fill="currentColor"/>
    </svg>
  );
}

export function XLogo({ size = 24, style, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" style={{ display: 'inline-block', verticalAlign: 'middle', ...style }} className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M25.935,21.921L25.096,20.719L18.413,11.161L21.29,11.161L26.683,18.875L27.523,20.076L34.533,30.103L31.656,30.103L25.935,21.921ZM28.501,18.938L36.405,9.751L34.532,9.751L27.669,17.728L22.187,9.751L15.865,9.751L24.154,21.814L15.865,31.449L17.738,31.449L24.986,23.024L30.775,31.449L37.097,31.449L28.5,18.938L28.501,18.938Z" fill="currentColor"/>
    </svg>
  );
}

export function InstagramLogo({ size = 24, style, className }: IconProps) {
  const id = useId();
  const fillColor = 'currentColor';
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" style={{ display: 'inline-block', verticalAlign: 'middle', ...style }} className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={id} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0" stopColor="#fdde84"/>
          <stop offset="0.21" stopColor="#fcb646"/>
          <stop offset="0.3" stopColor="#f58360"/>
          <stop offset="0.38" stopColor="#f05a7d"/>
          <stop offset="0.5" stopColor="#ee499a"/>
          <stop offset="0.63" stopColor="#a84f9e"/>
          <stop offset="0.74" stopColor="#7650a1"/>
          <stop offset="1" stopColor="#4b5aa8"/>
        </linearGradient>
      </defs>
      <path d="M31.697,12.639C30.894,12.639 30.243,13.29 30.243,14.093C30.243,14.896 30.894,15.547 31.697,15.547C32.5,15.547 33.151,14.896 33.151,14.093C33.151,13.29 32.5,12.639 31.697,12.639Z" fill={fillColor}/>
      <path d="M25.232,24.525C23.075,24.525 21.319,22.77 21.319,20.612C21.319,18.454 23.075,16.699 25.232,16.699C27.39,16.699 29.145,18.454 29.145,20.612C29.145,22.77 27.39,24.525 25.232,24.525ZM25.232,14.504C21.864,14.504 19.124,17.244 19.124,20.612C19.124,23.98 21.864,26.72 25.232,26.72C28.6,26.72 31.341,23.98 31.341,20.612C31.341,17.244 28.6,14.504 25.232,14.504Z" fill={fillColor}/>
      <path d="M20.179,10.544C17.357,10.544 15.062,12.839 15.062,15.66L15.062,25.564C15.062,28.385 17.357,30.68 20.179,30.68L30.082,30.68C32.903,30.68 35.199,28.385 35.199,25.564L35.199,15.66C35.199,12.839 32.903,10.544 30.082,10.544L20.179,10.544ZM30.082,33.014L20.179,33.014C16.071,33.014 12.729,29.672 12.729,25.564L12.729,15.66C12.729,11.552 16.071,8.21 20.179,8.21L30.082,8.21C34.19,8.21 37.532,11.552 37.532,15.66L37.532,25.564C37.532,29.672 34.19,33.014 30.082,33.014Z" fill={fillColor}/>
    </svg>
  );
}

import Container from './Container';

export default function Footer() {
  return (
    <Container className="py-16">
      <div className="flex flex-col items-center justify-center">
        <p className="text-gray-500 text-center text-sm">
          Design & Developed by Syndroy Araujo <br />
           © {new Date().getFullYear()}. All Rights Reserved.
        </p>
      </div>
    </Container>
  );
}
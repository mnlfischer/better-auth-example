import * as E from "@react-email/components";

export default function LoginEmail({ magicLink }: { magicLink: string }) {
  return (
    <E.Html lang="en" dir="ltr">
      <E.Head />
      <E.Tailwind
        config={{
          presets: [E.pixelBasedPreset],
        }}
      >
        <E.Body className="mx-auto my-auto bg-white px-2 font-sans">
          <E.Preview>Welcome to your app!</E.Preview>
          <E.Container className="mx-auto my-10 max-w-[465px] rounded border border-[#eaeaea] border-solid p-5">
            <E.Section className="mt-8">
              <span className="text-2xl font-bold">Example Login Mail</span>
            </E.Section>
            <E.Heading className="mx-0 my-7 p-0 font-normal text-xl text-black">
              🪄 Your Magic Login Link!
            </E.Heading>
            <E.Text className="text-base leading-6.5">
              <E.Link href={magicLink}>
                👉 Click here to log in 👈
              </E.Link>
            </E.Text>
          </E.Container>
        </E.Body>
      </E.Tailwind>
    </E.Html>
  );
}

LoginEmail.PreviewProps = {
  magicLink: "https://example.com/magic-link?token=abc123",
};

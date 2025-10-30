
export function DemoVideoSection() {
  return (
    <section id="demo" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-4">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">See Keiros in Action</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Watch how our technology transforms the delivery experience, from satellite to doorstep. This is the end of lost packages.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-5xl">
          <div className="aspect-video w-full overflow-hidden rounded-xl border shadow-2xl">
            <iframe 
              className="h-full w-full"
              src="https://www.youtube.com/embed/1VLiSrZBJMK6FgcGBZkBTt1LUw0kdjxO4?rel=0&autoplay=1&mute=1&loop=1&playlist=1VLiSrZBJMK6FgcGBZkBTt1LUw0kdjxO4" 
              title="Keiros Demo Video"
              allow="autoplay; encrypted-media"
              allowFullScreen
              frameBorder="0"
            >
            </iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

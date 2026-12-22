import fs from 'node:fs';
import path from 'node:path';
import { load, type CheerioAPI } from 'cheerio';
import { describe, expect, it } from 'vitest';
import { defaultLocale, locales } from '../i18n/config';
import { localizeHref, routePath, type RouteId } from '../i18n/routes';

const distRoot = path.resolve('dist');
const hasBuild = fs.existsSync(distRoot);

type Section = { heading: string; body: string };
type TitledBody = { title: string; body: string };
type PageData = Record<string, any> & { sections: Section[] };

// Strony prawne i kontakt renderują pole `sections`. Prawne numerują nagłówki przez „§ N”.
const sectionCases: { route: RouteId; dataFile: string; itemSelector: string; headingFor: (heading: string, index: number) => string }[] = [
  { route: 'contact', dataFile: 'contact.json', itemSelector: 'ul.lg-cpage__notes > li', headingFor: (heading) => heading },
  { route: 'cookies', dataFile: 'cookies.json', itemSelector: 'section.lg-legal__par', headingFor: (heading, index) => `§ ${index + 1} ${heading}` },
  { route: 'privacy-policy', dataFile: 'privacy-policy.json', itemSelector: 'section.lg-legal__par', headingFor: (heading, index) => `§ ${index + 1} ${heading}` },
  { route: 'terms', dataFile: 'terms.json', itemSelector: 'section.lg-legal__par', headingFor: (heading, index) => `§ ${index + 1} ${heading}` },
];

// Pola strukturalne: liczba i kolejność elementów musi zgadzać się z JSON.
const structuredCases: { route: RouteId; dataFile: string }[] = [
  { route: 'service-one', dataFile: 'services-service-one.json' },
  { route: 'service-two', dataFile: 'services-service-two.json' },
  { route: 'service-three', dataFile: 'services-service-three.json' },
  { route: 'services', dataFile: 'services.json' },
  { route: 'work', dataFile: 'work.json' },
  { route: 'about', dataFile: 'about.json' },
];

// Spacje niełamliwe z `noOrphans` i wielokrotne spacje nie są różnicą treści.
function clean(value: string | undefined): string {
  return (value ?? '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
}

function getRenderedRoute(routePathname: string): string {
  return path.join(distRoot, ...routePathname.split('/').filter(Boolean), 'index.html');
}

function readPage(locale: string, dataFile: string): PageData {
  // Tłumaczenie może jeszcze nie istnieć, wtedy strona renderuje się z języka domyślnego.
  const localePath = path.resolve('src/data', locale, 'pages', dataFile);
  const dataPath = fs.existsSync(localePath) ? localePath : path.resolve('src/data', defaultLocale, 'pages', dataFile);
  return JSON.parse(fs.readFileSync(dataPath, 'utf8')) as PageData;
}

function renderPage(routePathname: string): CheerioAPI {
  const outputPath = getRenderedRoute(routePathname);
  expect(fs.existsSync(outputPath)).toBe(true);
  return load(fs.readFileSync(outputPath, 'utf8'));
}

function expectTitledItems($: CheerioAPI, selector: string, items: TitledBody[]) {
  const rendered = $(selector);
  expect(rendered).toHaveLength(items.length);
  items.forEach((item, index) => {
    const element = rendered.eq(index);
    expect(clean(element.find('strong').first().text())).toBe(clean(item.title));
    expect(clean(element.find('p').first().text())).toBe(clean(item.body));
  });
}

describe.skipIf(!hasBuild)('shared content sections rendered output', () => {
  const pageCases = locales.flatMap((locale) => sectionCases.map((item) => ({ ...item, locale, path: routePath(item.route, locale) })));

  it.each(pageCases)('$path preserves section order and content', ({ path: routePathname, locale, dataFile, itemSelector, headingFor }) => {
    const pageData = readPage(locale, dataFile);
    const $ = renderPage(routePathname);
    const renderedSections = $(itemSelector);

    expect(renderedSections).toHaveLength(pageData.sections.length);

    pageData.sections.forEach((section, index) => {
      const rendered = renderedSections.eq(index);
      expect(clean(rendered.find('h2').text())).toBe(clean(headingFor(section.heading, index)));
      expect(clean(rendered.find('p').text())).toBe(clean(section.body));
    });
  });
});

describe.skipIf(!hasBuild)('structured page fields rendered output', () => {
  const pageCases = locales.flatMap((locale) => structuredCases.map((item) => ({ ...item, locale, path: routePath(item.route, locale) })));

  it.each(pageCases.filter((item) => item.route.startsWith('service-')))('$path renders weDo and youProvide items', ({ path: routePathname, locale, dataFile }) => {
    const pageData = readPage(locale, dataFile);
    const $ = renderPage(routePathname);

    expectTitledItems($, '.lg-scope__col--do li', pageData.weDo.items);
    expectTitledItems($, '.lg-scope__col--you li', pageData.youProvide.items);
  });

  it.each(pageCases.filter((item) => item.route === 'services'))('$path renders every service card', ({ path: routePathname, locale, dataFile }) => {
    const pageData = readPage(locale, dataFile);
    const $ = renderPage(routePathname);
    const cards = $('.lg-svcs__item');

    expect(cards).toHaveLength(pageData.items.length);
    pageData.items.forEach((item: TitledBody & { href: string }, index: number) => {
      expect(clean(cards.eq(index).find('h2').text())).toBe(clean(item.title));
      expect(cards.eq(index).find('a.lg-svcs__card').attr('href')).toBe(localizeHref(item.href, locale));
    });
  });

  it.each(pageCases.filter((item) => item.route === 'work'))('$path renders every client story', ({ path: routePathname, locale, dataFile }) => {
    const pageData = readPage(locale, dataFile);
    const $ = renderPage(routePathname);
    const stories = $('article.lg-story');

    expect(stories).toHaveLength(pageData.stories.length);
    pageData.stories.forEach((story: Record<string, string>, index: number) => {
      const rendered = stories.eq(index);
      expect(clean(rendered.find('h2').text())).toBe(clean(story.company));
      expect(clean(rendered.find('.lg-story__figure').text())).toContain(clean(story.figure));
      expect(clean(rendered.find('.lg-story__figure').text())).toContain(clean(story.figureLabel));
    });
  });

  it.each(pageCases.filter((item) => item.route === 'about'))('$path renders every milestone', ({ path: routePathname, locale, dataFile }) => {
    const pageData = readPage(locale, dataFile);
    const $ = renderPage(routePathname);
    const milestones = $('.lg-years li');

    expect(milestones).toHaveLength(pageData.milestones.length);
    pageData.milestones.forEach((milestone: { year: string; text: string }, index: number) => {
      const rendered = milestones.eq(index);
      expect(clean(rendered.find('.lg-years__year').text())).toBe(clean(milestone.year));
      expect(clean(rendered.find('p').text())).toBe(clean(milestone.text));
    });
  });
});

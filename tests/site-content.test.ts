import { test } from "node:test";
import assert from "node:assert/strict";
import { siteContentSchema,readSiteContent,heroLinkVisible } from "../src/lib/site-content";
test("content defaults retain JavaScript and allow blank optional text",()=>{
 assert.equal(readSiteContent(undefined).heroBackdrop,"JavaScript");
 assert.equal(readSiteContent({}).heroBackdrop,"JavaScript");
 assert.equal(readSiteContent({heroBackdrop:""}).heroBackdrop,"");
 assert.equal(siteContentSchema.safeParse({heroTitle:""}).success,true);
});
test("content rejects executable content, unsafe links and oversized data",()=>{
 for(const heroCtaHref of ["javascript:alert(1)","//evil.test","/\\evil.test","mailto:bad"]){assert.equal(siteContentSchema.safeParse({heroCtaHref}).success,false);}
 for(const heroCtaHref of ["#about","/projects","https://example.com","mailto:owner@example.com"]){assert.equal(siteContentSchema.safeParse({heroCtaHref}).success,true);}
 assert.equal(siteContentSchema.safeParse({heroTitle:"<script>"}).success,false);
 assert.equal(siteContentSchema.safeParse({heroBackdrop:"x".repeat(25)}).success,false);
 assert.equal(siteContentSchema.safeParse({faqs:[{question:"",answer:""}]}).success,false);
});

test("hero CTA does not point at hidden home sections",()=>{assert.equal(heroLinkVisible("#about",[]),false);assert.equal(heroLinkVisible("/#about",[]),false);assert.equal(heroLinkVisible("#about",["#about"]),true);assert.equal(heroLinkVisible("/contact",[]),true);});

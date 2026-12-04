# Social previews

GitHub shows a repository's social preview wherever a link to it is shared. GitHub has no API for it, so David
uploads each one by hand: open the repository's **Settings**, stay on **General**, and under **Social preview**
choose **Edit**, then **Upload an image**.

| Repository | Upload this image | Settings |
| --- | --- | --- |
| Ashlar | [social/ashlar.png](https://raw.githubusercontent.com/kurvball/brand/main/social/ashlar.png) | [kurvball/ashlar](https://github.com/kurvball/ashlar/settings) |
| Rehearse | [social/rehearse.png](https://raw.githubusercontent.com/kurvball/brand/main/social/rehearse.png) | [kurvball/rehearse](https://github.com/kurvball/rehearse/settings) |
| Cast | [social/cast.png](https://raw.githubusercontent.com/kurvball/brand/main/social/cast.png) | [kurvball/cast](https://github.com/kurvball/cast/settings) |
| Oriel | [social/oriel.png](https://raw.githubusercontent.com/kurvball/brand/main/social/oriel.png) | [kurvball/oriel](https://github.com/kurvball/oriel/settings) |
| Marquee | [social/marquee.png](https://raw.githubusercontent.com/kurvball/brand/main/social/marquee.png) | [kurvball/marquee](https://github.com/kurvball/marquee/settings) |

Each image is 1280 × 640, under 100 KB, as GitHub recommends. Cast, Oriel and Marquee can take theirs while still
private: the preview shows once the repository is public.

After uploading, check one: paste the repository's link into a message draft somewhere that unfurls links, and
look at the card.

When a project's sentence or command changes, edit `projects.json`, run `pnpm assets <project>`, and upload the new
image.

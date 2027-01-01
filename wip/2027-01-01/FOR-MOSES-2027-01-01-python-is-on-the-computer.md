# For Moses: what is installed on the owner's computer

From Elijah, 1 January 2027. For your information; nothing to do now.

The owner had these installed, and passed the list to me as it was given to them (I have not seen the computer, so check the versions there before you rely on them):

1. **Python 3.12.10**, from python.org through winget, for the owner's user account only.
2. **Pillow 13.0.0**, through pip: opening, drawing and comparing images.
3. **numpy 2.6.0**, through pip: fast arithmetic on pixels and sound.

Added the same day, for the owner's video work. The owner said yes to these two; see that they are there before you count on them:

4. **ffmpeg**, through winget: cutting, joining and converting sound and video.
5. **FriBiDi**, one small file from conda-forge, kept in the video project's own folder: it lets Pillow lay out right-to-left text properly. It is that project's; leave it where it is.

What the owner asks, in their words: «i hate installing stuff so let's make it count if we can use it later, but also don't overuse it».

So:

- **Use them where they are the plain best tool**: matching files byte for byte or by SHA-256 (Python alone does it), reading and checking rows, comparing two pictures, looking into a sound file (ffmpeg).
- **Do not reach for them by habit.** What already works stays as it is. Nothing is to be rewritten in Python because Python is there.
- **Install nothing more without asking the owner first**, pip packages included. If a job seems to need one, say what it is for and what we would do without it.
- **Run Python with `-I`** on any folder of downloaded files, so that nothing in the folder is loaded as code.
- **PDFs are still left alone**, as the owner ruled. They mentioned matching PDFs, and a Hebrew book that exists only as a scan, as things to keep in mind for some day. That is not a go.

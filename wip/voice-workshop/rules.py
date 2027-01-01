# which of two sayings a word has, place by place, read one by one on 1 January 2027. Every line: the word, what she is to be handed, and where: a test of the words around it, or the verses by name.
import re
def R(s): return {tuple(x.rsplit(' ',1)) for x in s.split('; ')}
def want(w,who,b,l,k,pre,post,now):
    """the sound this word should have here, or None where the speller has it right. pre and post: the words before it, and it with the words after"""
    at=(b,l); be=who=='be'
    if w=='live': return 'lˈaɪv' if re.match(r'live (dog|one|clean|bird|goat|coal)',post) else 'lˈɪv'
    if w=='lives': return 'lˈɪvz' if re.search(r"(?<!\w)(your god|LORD|G[Oo][Dd]|Israel,|Pharaoh|Beersheba|Jacob|a man|Hosts|saves Israel|son of Jesse|your soul|the king|Redeemer|no one|no man|who|he|He|Everything that|still|foreigner) $",pre) and not re.search(r'for the $',pre) else None
    if w=='read':
        if be:
            if at in R('deuteronomy 17:19; deuteronomy 31:11; joshua 8:35; jeremiah 36:13; jeremiah 36:6; jeremiah 51:61; isaiah 29:11; isaiah 29:12; isaiah 34:16') or b=='daniel' or (at==('jeremiah','36:15') and not pre.endswith('Baruch ')): return 'ɹˈiːd'
            return 'ɹˈɛd'
        return 'ɹˈɛd' if re.search(r'\b(he|they|when|was|have|has|were) $',pre) and not re.search(r'will (he|they) $',pre) else 'ɹˈiːd'
    if w=='tear': return 'tˈɛɹ'
    if w=='tears': return 'tˈɛɹz' if at in R('deuteronomy 33:20; micah 5:7; proverbs 14:1; proverbs 15:25; judges 14:6; leviticus 14:43; job 12:14; job 19:10; job 18:4; genesis 49:27') else 'tˈɪɹz'
    if w=='bow':
        if be and at in R('exodus 11:8; genesis 41:43; ii-samuel 16:4; proverbs 14:19; psalms 45:12; psalms 72:9; psalms 86:9'): return 'bˈaʊ'
        return 'bˈoʊ' if not be and at==('i-samuel','18:4') else None
    if w=='bows': return 'bˈaʊz' if at in R('isaiah 44:15; psalms 66:4') and be else None
    if w=='wind': return 'wˈɪnd' if at in R('isaiah 26:18; job 6:26') else None
    if w=='use':
        if be: return 'jˈuːz' if at in R('deuteronomy 20:20; exodus 26:37; exodus 30:16; exodus 30:26; ezekiel 5:1; ezekiel 23:43; isaiah 27:11; jeremiah 2:22; job 19:5') else None
        return 'jˈuːz' if at==('genesis','34:31') else 'jˈuːs' if re.search(r'put (them )?to $',pre) else None
    if w=='close': return 'klˈoʊz' if at in (R('isaiah 6:10; isaiah 66:9; leviticus 14:38; psalms 69:16') if be else R('nehemiah 6:10; psalms 69:16')) else 'klˈoʊs' if at==('jeremiah','13:21') else None
    if w=='present':
        noun='pɹˈɛzənt'; verb='pɹɪzˈɛnt'
        if be: return noun if re.search(r'\b(not|was|were|are|am|those|be) $',pre) and not re.search(r'(must|are to|did|do|shall) not $',pre) else verb
        if re.match(r'present,? (his|your|its|my|their)\b(?!elf|sel)',post) or re.search(r'\b(a|the|every|this is the|and every) $',pre) or re.match(r'present of (a|an|the|first|grain|Aaron|God)',post): return noun
        return verb
    if w=='presents': return 'pɹɪzˈɛnts' if be or at==('leviticus','7:16') else None
    if w=='produce':
        if be: return 'pɹˈɑːduːs' if at in R('joshua 5:11; joshua 5:12; lamentations 4:9; psalms 144:13') else None
        return 'pɹədˈuːs' if re.search(r'\b(will|to|it) $',pre) else 'pɹˈɑːduːs'
    if w=='separate': return 'sˈɛpɚɹˌeɪt' if at in R('ezra 10:11; judges 7:5; numbers 16:21; genesis 13:9') else None
    if w=='rebel': return 'ɹᵻbˈɛl' if be and at in R('amos 4:4; i-samuel 12:15; isaiah 1:20') else None
    if w=='rebels': return 'ɹˈɛbəlz' if be and at==('numbers','20:10') else None
    if w=='content': return 'kəntˈɛnt'
    if w=='conduct': return None if be else 'kəndˈʌkt' if re.match(r'conduct,? (a case|case|with)',post) else 'kˈɑːndʌkt'
    if w=='lead': return 'lˈɛd' if at in R('exodus 15:10; ezekiel 22:18; ezekiel 22:20; ezekiel 27:12; jeremiah 6:29; job 19:24; numbers 31:22; zechariah 5:7; zechariah 5:8') else None
    if w=='house': return 'hˈaʊs'
    if w=='record': return 'ɹᵻkˈɔːɹd' if at==('jeremiah','22:30') else None
    if w=='associates': return None if re.match(r'associates with',post) and not be else 'ɐsˈoʊsiəts'
    if w=='advocate': return 'ˈædvəkət'
    if w=='convict': return 'kənvˈɪkt'
    if w=='excuse': return 'ɛkskjˈuːz'
    if w=='permit': return 'pɚmˈɪt'
    if w=='survey': return 'sɚvˈeɪ'
    if w=='insult': return 'ɪnsˈʌlt' if be and at in R('psalms 69:10; ruth 2:15') else None
    if w=='insults': return 'ɪnsˈʌlts' if be and at in R('job 20:3; proverbs 17:5; psalms 55:13') else None
    if w=='escort': return 'ɛskˈɔːɹt' if at in R('ii-samuel 19:16; isaiah 14:2') else None
    if w=='torment': return 'tɔːɹmˈɛnt' if at in R('i-samuel 16:14; job 19:2; isaiah 51:23') else None
    if w=='beloved': return 'bᵻlˈʌvᵻd'
    if w=='aged': return 'ˈeɪdʒᵻd' if at in R('job 15:10; joel 2:16; leviticus 19:32; proverbs 17:6; job 12:12; job 32:6') else None
    if w=='midair': return 'mˌɪdˈɛɹ'
    if w=='beautiful': return 'bjˈuːɾəfəl'
WORDS='live lives read tear tears bow bows wind use close present presents produce separate rebel rebels content conduct lead house record associates advocate convict excuse permit survey insult insults escort torment beloved aged midair beautiful'.split()
